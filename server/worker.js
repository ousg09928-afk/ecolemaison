// Serveur de l'app « École à la maison » : un seul Worker sur le Cloudflare de l'administration.
// - Sert l'app des familles (/) et la tour de contrôle (/tour/), fichiers statiques du dépôt.
// - Garde dans D1 : réglages, matières, programmes publiés, familles (mot de passe haché), clés, parrainage, suivi des enfants.
// - Chaque famille peut connecter son Google Drive : une copie de son suivi y est écrite (fichier « suivi.json », accès drive.file).
// - Seul le serveur décide de ce qui compte : connexion, inscription, activation d'une clé, demande de récompense de parrainage.
// Secrets du Worker (jamais dans le dépôt, posés par .github/workflows/deployer.yml) : ADMIN_KEY (clé de la tour),
// CHIFFRE (créé au premier déploiement), GOOGLE_CLIENT_ID et GOOGLE_CLIENT_SECRET (facultatifs, Drive des familles).

const JSONH = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
const json = (o, s = 200, h = {}) => new Response(JSON.stringify(o), { status: s, headers: { ...JSONH, ...h } });
class Fail extends Error { constructor(s, m) { super(m); this.status = s; } }
const fail = (s, m) => { throw new Fail(s, m); };
const body = async (req) => { try { return await req.json(); } catch { return {}; } };
const ID = /^[a-z0-9-]{2,30}$/;
const NIVEAUX = ['PS', 'MS', 'GS', 'CP', 'CE1', 'CE2', 'CM1', 'CM2', '6e', '5e', '4e', '3e'];
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const hasard = (n, a = ALPHA) => { let s = ''; for (const x of crypto.getRandomValues(new Uint8Array(n))) s += a[x % a.length]; return s; };
const hex = (u) => [...new Uint8Array(u)].map((x) => x.toString(16).padStart(2, '0')).join('');
const sha = async (t) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));

// ---------- dates (mêmes règles que js/store.js) ----------
const jour = (d = new Date()) => new Date(d).toISOString().slice(0, 10);
const ajouterJours = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return jour(d); };
const ajouterMois = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCMonth(d.getUTCMonth() + n); d.setUTCDate(d.getUTCDate() - 1); return jour(d); };
const ecart = (a, b) => Math.round((new Date(b + 'T12:00:00Z') - new Date(a + 'T12:00:00Z')) / 864e5);
function anneeScolaire(iso = jour()) { const [y, m] = iso.split('-').map(Number); const d = m >= 9 ? y : y - 1; return { debut: d + '-09-01', fin: (d + 1) + '-08-31', nom: d + '-' + (d + 1) }; }
function periode(r, iso = jour()) {
  if (r.decoupage === 'civile') { const y = iso.slice(0, 4); return { debut: y + '-01-01', fin: y + '-12-31', nom: y }; }
  if (r.decoupage === 'glissante') return { debut: ajouterJours(iso, -364), fin: iso, nom: '12 derniers mois' };
  return anneeScolaire(iso);
}

// ---------- réglages par défaut (l'administration les change dans la tour) ----------
const REGLAGES = () => ({ nomApp: 'École à la maison', prix: '29 €', prixDetail: 'par an, pour toute la famille', whatsapp: '',
  seuil: 2, recompenseMois: 12, maxParPeriode: 1, decoupage: 'scolaire', validationManuelle: true, affiliationActive: true,
  prefixe: 'EAM', dureeDefaut: 'scolaire', grace: 0, enfantsMax: 0, annee: anneeScolaire().nom });
async function kv(env, k, def) { const r = await env.DB.prepare('SELECT v FROM kv WHERE k = ?').bind(k).first(); return r ? JSON.parse(r.v) : def; }
const putKv = (env, k, v) => env.DB.prepare('INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v').bind(k, JSON.stringify(v));
const reglages = async (env) => ({ ...REGLAGES(), ...(await kv(env, 'reglages', {})) });

// ---------- mots de passe (PBKDF2-SHA256, 100 000 tours) ----------
async function hacher(mdp, sel = hex(crypto.getRandomValues(new Uint8Array(16)))) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(mdp), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(sel), iterations: 100000 }, k, 256);
  return 'pbkdf2$' + sel + '$' + hex(b);
}
async function verifier(mdp, h) { const [, sel] = String(h).split('$'); if (!sel) return false; const x = await hacher(mdp, sel); let d = x.length ^ h.length; for (let i = 0; i < Math.min(x.length, h.length); i++) d |= x.charCodeAt(i) ^ h.charCodeAt(i); return !d; }
const memeCle = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return !d; };
async function essai(env, k) {
  const r = await env.DB.prepare('SELECT n, exp FROM essais WHERE k = ?').bind(k).first();
  if (r && r.exp > Date.now() && r.n >= 8) fail(429, 'Trop d\'essais. Réessayez dans un quart d\'heure.');
}
const rate = (env, k) => env.DB.prepare('INSERT INTO essais (k, n, exp) VALUES (?, 1, ?) ON CONFLICT (k) DO UPDATE SET n = CASE WHEN exp < ?3 THEN 1 ELSE n + 1 END, exp = CASE WHEN exp < ?3 THEN ?2 ELSE exp END').bind(k, Date.now() + 15 * 60e3, Date.now()).run();

// ---------- sessions (cookie HttpOnly ; eam_f = famille, eam_t = tour) ----------
const cookies = (req) => Object.fromEntries((req.headers.get('Cookie') || '').split(';').map((x) => x.trim().split('=')).filter((x) => x[0]).map(([k, ...v]) => [k, v.join('=')]));
async function qui(env, req, nom) {
  const j = cookies(req)[nom]; if (!j || !/^[A-Za-z0-9]{40}$/.test(j)) return null;
  const r = await env.DB.prepare('SELECT qui, exp FROM sessions WHERE jeton = ?').bind(await sha(j)).first();
  return r && r.exp > Date.now() ? r.qui : null;
}
async function ouvrir(env, nom, q, jours) {
  const j = hasard(40, 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789');
  await env.DB.prepare('DELETE FROM sessions WHERE exp < ?').bind(Date.now()).run();
  await env.DB.prepare('INSERT INTO sessions (jeton, qui, exp) VALUES (?, ?, ?)').bind(await sha(j), q, Date.now() + jours * 864e5).run();
  return `${nom}=${j}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${jours * 86400}`;
}
const fermer = (nom) => `${nom}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;

// ---------- chiffrement (accès Drive des familles), AES-GCM ----------
let ck = null;
async function cle(env) { if (!env.CHIFFRE) fail(500, 'secret CHIFFRE absent : relancez le déploiement'); if (!ck) ck = await crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', new TextEncoder().encode(env.CHIFFRE)), 'AES-GCM', false, ['encrypt', 'decrypt']); return ck; }
const b64 = (u) => btoa(String.fromCharCode(...new Uint8Array(u)));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function enc(env, t) { const iv = crypto.getRandomValues(new Uint8Array(12)); return b64(iv) + ':' + b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await cle(env), new TextEncoder().encode(t))); }
async function dec(env, s) { const [iv, c] = String(s).split(':'); return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(iv) }, await cle(env), unb64(c))); }

// ---------- lecture des données ----------
const ligneFamille = (env, id) => env.DB.prepare('SELECT * FROM familles WHERE id = ?').bind(id).first();
const sansSecret = (r) => ({ ...JSON.parse(r.data), drive: !!r.drive_rt, driveEmail: r.drive_email || '', driveCopie: r.drive_copie || 0, driveErreur: r.drive_erreur || '' });
async function lesCles(env, fid) { const { results } = fid === undefined ? await env.DB.prepare('SELECT data FROM cles').all() : await env.DB.prepare('SELECT data FROM cles WHERE famille = ?').bind(fid).all(); return results.map((x) => JSON.parse(x.data)).sort((a, b) => (b.creeLe || '').localeCompare(a.creeLe || '')); }
async function lesReclamations(env, pid) { const { results } = pid === undefined ? await env.DB.prepare('SELECT data FROM reclamations').all() : await env.DB.prepare('SELECT data FROM reclamations WHERE parrain = ?').bind(pid).all(); return results.map((x) => JSON.parse(x.data)).sort((a, b) => (b.le || '').localeCompare(a.le || '') || (b.id || '').localeCompare(a.id || '')); }
async function catalogue(env, avecObjectifs) {
  const c = { matieres: await kv(env, 'matieres', null), programmes: await kv(env, 'programmes', {}), sources: await kv(env, 'sources', {}), objectifs: [] };
  if (avecObjectifs) { const { results } = await env.DB.prepare("SELECT v FROM kv WHERE k LIKE 'objectifs:%'").all(); for (const r of results) c.objectifs.push(...JSON.parse(r.v)); }
  return c;
}
// La même forme que l'état de la démo (js/store.js), limitée à ce que la personne connectée a le droit de voir.
async function vue(env, req, url) {
  const r = await reglages(env);
  const base = { v: 6, reglages: r, familles: [], cles: [], reclamations: [], suivis: {} };
  if (url.searchParams.get('vue') === 'tour') {
    if ((await qui(env, req, 'eam_t')) !== 'admin') return { role: null, etat: { ...base, catalogue: await catalogue(env, false) } };
    const { results } = await env.DB.prepare('SELECT * FROM familles').all();
    return { role: 'admin', etat: { ...base, catalogue: await catalogue(env, true), familles: results.map(sansSecret), cles: await lesCles(env), reclamations: await lesReclamations(env) } };
  }
  const sp = url.searchParams.get('spectateur');
  if (sp) {
    // lien « spectateur » (grand-parent…) : lecture seule du suivi d'une famille
    if (!/^[a-z]{0,8}-[a-z0-9]{4}$/.test(sp)) return { role: null, etat: { ...base, catalogue: await catalogue(env, false) } };
    const { results } = await env.DB.prepare('SELECT * FROM familles WHERE data LIKE ?').bind('%"code":"' + sp + '"%').all();
    const f = results.find((x) => JSON.parse(x.data).spectateurs.some((s) => s.code === sp));
    if (!f) return { role: null, etat: { ...base, catalogue: await catalogue(env, false) } };
    const d = sansSecret(f); delete d.pin;
    return { role: 'spectateur', moi: d.id, etat: { ...base, catalogue: await catalogue(env, true), familles: [d], suivis: JSON.parse(f.suivis) } };
  }
  const fid = await qui(env, req, 'eam_f');
  const f = fid && await ligneFamille(env, fid);
  if (!f) return { role: null, etat: { ...base, catalogue: await catalogue(env, false) } };
  // ses filleuls : juste ce qu'il faut pour son parrainage
  const { results: fs } = await env.DB.prepare('SELECT data FROM familles WHERE parrain = ?').bind(fid).all();
  const filleuls = fs.map((x) => JSON.parse(x.data)).map((x) => ({ id: x.id, prenom: x.prenom, nom: x.nom, parrain: x.parrain, premiereActivation: x.premiereActivation, creeLe: x.creeLe, enfants: [], spectateurs: [], installe: true }));
  return { role: 'famille', moi: fid, etat: { ...base, catalogue: await catalogue(env, true), familles: [sansSecret(f), ...filleuls], cles: await lesCles(env, fid), reclamations: await lesReclamations(env, fid), suivis: JSON.parse(f.suivis) } };
}

// ---------- accès, clés, parrainage (mêmes règles que js/store.js) ----------
function acces(cles, r, t = jour()) {
  const ks = cles.filter((k) => k.utiliseeLe && !k.revoquee);
  if (!ks.length) return { actif: false, jusqu: null };
  const debut = ks.map((k) => k.du).sort()[0], fin = ks.map((k) => k.au).sort().slice(-1)[0];
  return { actif: t >= debut && t <= ajouterJours(fin, Number(r.grace) || 0), jusqu: fin };
}
const codeCle = (prefixe) => { let s = prefixe || 'EAM'; for (let b = 0; b < 3; b++) s += '-' + hasard(4); return s; };
const putCle = (env, k) => env.DB.prepare('INSERT INTO cles (code, famille, data) VALUES (?, ?, ?) ON CONFLICT (code) DO UPDATE SET famille = excluded.famille, data = excluded.data').bind(k.code, k.famille || '', JSON.stringify(k));
const putRecl = (env, x) => env.DB.prepare('INSERT INTO reclamations (id, parrain, data) VALUES (?, ?, ?) ON CONFLICT (id) DO UPDATE SET data = excluded.data').bind(x.id, x.parrain, JSON.stringify(x));
async function majData(env, id, f) { await env.DB.prepare('UPDATE familles SET data = ?, parrain = ? WHERE id = ?').bind(JSON.stringify(f), f.parrain || '', id).run(); }

async function activerCle(env, fid, saisie) {
  const c = String(saisie || '').trim().toUpperCase().replace(/\s+/g, '');
  await essai(env, 'cle:' + fid);
  const row = c && await env.DB.prepare('SELECT data FROM cles WHERE code = ?').bind(c).first();
  if (!row) { await rate(env, 'cle:' + fid); fail(400, 'Cette clé n\'existe pas. Vérifiez chaque caractère.'); }
  const k = JSON.parse(row.data);
  if (k.revoquee) fail(400, 'Cette clé a été annulée.');
  if (k.utiliseeLe) fail(400, 'Cette clé a déjà été utilisée.');
  if (k.famille && k.famille !== fid) fail(400, 'Cette clé est réservée à une autre famille.');
  k.famille = fid; k.utiliseeLe = jour();
  const fr = await ligneFamille(env, fid); const f = JSON.parse(fr.data);
  const ops = [putCle(env, k)];
  if (!f.premiereActivation && k.origine === 'achat') { f.premiereActivation = jour(); ops.push(env.DB.prepare('UPDATE familles SET data = ? WHERE id = ?').bind(JSON.stringify(f), fid)); }
  await env.DB.batch(ops); return k;
}
async function parrainage(env, pid, r) {
  const p = periode(r);
  const recl = await lesReclamations(env, pid);
  const utilises = new Set(recl.filter((x) => x.etat !== 'refusee').flatMap((x) => x.filleuls));
  const { results } = await env.DB.prepare('SELECT data FROM familles WHERE parrain = ?').bind(pid).all();
  const valides = results.map((x) => JSON.parse(x.data)).filter((f) => f.premiereActivation && f.premiereActivation >= p.debut && f.premiereActivation <= p.fin);
  const disponibles = valides.filter((f) => !utilises.has(f.id));
  const cette = recl.filter((x) => x.periode === p.nom && x.etat !== 'refusee');
  const max = Number(r.maxParPeriode) || 0;
  const seuil = Number(r.seuil) || 1;
  return { p, disponibles, seuil, peut: r.affiliationActive && !(max > 0 && cette.length >= max) && !cette.some((x) => x.etat === 'demandee') && disponibles.length >= seuil };
}
async function accorder(env, x, r) {
  const a = acces(await lesCles(env, x.parrain), r);
  const du = a.jusqu && a.jusqu >= jour() ? ajouterJours(a.jusqu, 1) : jour();
  const k = { code: codeCle(r.prefixe), du, au: ajouterMois(du, Number(r.recompenseMois) || 12), prix: 'offert', note: 'Parrainage ' + x.periode, famille: x.parrain, origine: 'parrainage', creeLe: jour(), utiliseeLe: jour(), revoquee: false };
  x.etat = 'accordee'; x.cle = k.code; x.accordeeLe = jour();
  await env.DB.batch([putCle(env, k), putRecl(env, x)]);
}

// ---------- écriture : famille (sa fiche + le suivi de ses enfants) ----------
const PROTEGES = ['id', 'parrain', 'creeLe', 'premiereActivation', 'drive', 'driveEmail', 'driveCopie', 'driveErreur'];
async function ecrireFamille(env, ctx, fid, d) {
  const row = await ligneFamille(env, fid); if (!row) fail(401, 'Session expirée : reconnectez-vous.');
  const avant = JSON.parse(row.data);
  let data = avant, suivis = JSON.parse(row.suivis);
  if (d.famille) {
    if (typeof d.famille !== 'object' || !Array.isArray(d.famille.enfants)) fail(400, 'Fiche illisible.');
    data = { ...d.famille }; for (const k of PROTEGES) { if (k in avant) data[k] = avant[k]; else delete data[k]; }
    delete data.mdp; data.drive = undefined; delete data.drive;
  }
  if (d.suivis) { if (typeof d.suivis !== 'object') fail(400, 'Suivi illisible.'); suivis = d.suivis; }
  const ids = new Set(data.enfants.map((e) => e.id)); for (const k of Object.keys(suivis)) if (!ids.has(k)) delete suivis[k];
  const sd = JSON.stringify(data), ss = JSON.stringify(suivis);
  if (sd.length > 1e6 || ss.length > 8e6) fail(413, 'Données trop volumineuses.');
  await env.DB.prepare('UPDATE familles SET data = ?, suivis = ?, maj = ? WHERE id = ?').bind(sd, ss, Date.now(), fid).run();
  // copie sur le Drive de la famille, au plus une fois par minute (le reste est rattrapé chaque nuit)
  if (row.drive_rt && Date.now() - (row.drive_copie || 0) > 60e3) ctx.waitUntil(copierDrive(env, fid).catch(() => {}));
}

// ---------- écriture : tour (l'administration) ----------
async function ecrireTour(env, parts) {
  const ops = [];
  for (const k of ['reglages', 'matieres', 'programmes', 'sources']) if (k in parts) ops.push(putKv(env, k, parts[k]));
  for (const k of Object.keys(parts)) if (/^objectifs:[A-Za-z0-9]{2,3}$/.test(k) && NIVEAUX.includes(k.slice(10))) ops.push(Array.isArray(parts[k]) && parts[k].length ? putKv(env, k, parts[k]) : env.DB.prepare('DELETE FROM kv WHERE k = ?').bind(k));
  if (Array.isArray(parts.cles)) {
    // l'activation d'une clé appartient au serveur : une clé déjà activée par une famille garde sa date et sa famille
    const deja = new Map((await lesCles(env)).map((k) => [k.code, k]));
    for (const k of parts.cles) {
      if (!k || !/^[A-Z0-9-]{6,40}$/.test(k.code || '')) continue;
      const s = deja.get(k.code);
      const n = s && s.utiliseeLe ? { ...k, utiliseeLe: s.utiliseeLe, famille: s.famille } : { ...k };
      if (!s || JSON.stringify(s) !== JSON.stringify(n)) ops.push(putCle(env, n));
    }
  }
  if (Array.isArray(parts.reclamations)) {
    const deja = new Map((await lesReclamations(env)).map((x) => [x.id, x]));
    for (const x of parts.reclamations) { if (!x || !x.id || !x.parrain) continue; const s = deja.get(x.id); if (!s || JSON.stringify(s) !== JSON.stringify(x)) ops.push(putRecl(env, { ...(s || {}), ...x })); }
  }
  if (parts.familles && typeof parts.familles === 'object') {
    // l'administration corrige seulement le parrain, tant que la famille n'a pas activé sa première clé
    for (const [id, ch] of Object.entries(parts.familles)) {
      const row = await ligneFamille(env, id); if (!row) continue; const f = JSON.parse(row.data);
      const p = String(ch.parrain || '');
      if (f.parrain !== p && !f.premiereActivation && (p === '' || (p !== id && await ligneFamille(env, p)))) { f.parrain = p; ops.push(env.DB.prepare('UPDATE familles SET data = ?, parrain = ? WHERE id = ?').bind(JSON.stringify(f), p, id)); }
    }
  }
  for (let i = 0; i < ops.length; i += 50) await env.DB.batch(ops.slice(i, i + 50));
}

// ---------- Google Drive de la famille (copie du suivi) ----------
const G_AUTH = 'https://accounts.google.com/o/oauth2/v2/auth', G_TOKEN = 'https://oauth2.googleapis.com/token', G_DRIVE = 'https://www.googleapis.com/drive/v3', G_UP = 'https://www.googleapis.com/upload/drive/v3';
const googlePret = (env) => !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
const retour = (url) => url.origin + '/api/drive/retour';
async function jetonGoogle(env, row) {
  const r = await fetch(G_TOKEN, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, refresh_token: await dec(env, row.drive_rt), grant_type: 'refresh_token' }) });
  const j = await r.json().catch(() => ({})); if (!r.ok || !j.access_token) throw new Error('accès Google retiré ou expiré : reconnectez le Drive');
  return j.access_token;
}
async function copierDrive(env, fid) {
  const row = await ligneFamille(env, fid); if (!row || !row.drive_rt || !googlePret(env)) return;
  try {
    const H = { Authorization: 'Bearer ' + await jetonGoogle(env, row) };
    const f = JSON.parse(row.data);
    const contenu = JSON.stringify({ app: 'ecole-a-la-maison', le: new Date().toISOString(), famille: { ...f, pin: undefined }, suivis: JSON.parse(row.suivis) }, null, 1);
    let fichier = row.drive_fichier;
    if (fichier) {
      const x = await fetch(`${G_UP}/files/${encodeURIComponent(fichier)}?uploadType=media`, { method: 'PATCH', headers: { ...H, 'Content-Type': 'application/json' }, body: contenu });
      if (x.status === 404) fichier = '';
      else if (!x.ok) throw new Error('écriture refusée par Google (' + x.status + ')');
    }
    if (!fichier) {
      const fd = new FormData();
      fd.append('metadata', new Blob([JSON.stringify({ name: 'suivi.json', parents: row.drive_dossier ? [row.drive_dossier] : [] })], { type: 'application/json' }));
      fd.append('file', new Blob([contenu], { type: 'application/json' }));
      const x = await fetch(`${G_UP}/files?uploadType=multipart&fields=id`, { method: 'POST', headers: H, body: fd });
      const xj = await x.json().catch(() => ({})); if (!x.ok || !xj.id) throw new Error('fichier impossible à créer sur le Drive');
      fichier = xj.id;
    }
    await env.DB.prepare('UPDATE familles SET drive_fichier = ?, drive_copie = ?, drive_erreur = NULL WHERE id = ?').bind(fichier, Date.now(), fid).run();
  } catch (e) { await env.DB.prepare('UPDATE familles SET drive_erreur = ? WHERE id = ?').bind(String(e.message).slice(0, 200), fid).run(); throw e; }
}
async function debutDrive(env, url, fid) {
  if (!googlePret(env)) fail(409, 'La sauvegarde Google Drive n\'est pas encore ouverte par l\'administration.');
  const etat = hex(crypto.getRandomValues(new Uint8Array(24)));
  await env.DB.prepare('DELETE FROM oauth WHERE exp < ?').bind(Date.now()).run();
  await env.DB.prepare('INSERT INTO oauth (etat, fid, exp) VALUES (?, ?, ?)').bind(etat, fid, Date.now() + 10 * 60e3).run();
  const f = JSON.parse((await ligneFamille(env, fid)).data);
  const q = new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, redirect_uri: retour(url), response_type: 'code', scope: 'https://www.googleapis.com/auth/drive.file', access_type: 'offline', prompt: 'consent', include_granted_scopes: 'false', state: etat, ...(f.gmail ? { login_hint: f.gmail } : {}) });
  return { url: G_AUTH + '?' + q };
}
async function retourGoogle(env, url) {
  const vers = (q) => Response.redirect(url.origin + '/#/p/reglages?drive=' + q, 302);
  const st = url.searchParams.get('state') || '';
  const o = /^[0-9a-f]{48}$/.test(st) ? await env.DB.prepare('SELECT * FROM oauth WHERE etat = ?').bind(st).first() : null;
  if (o) await env.DB.prepare('DELETE FROM oauth WHERE etat = ?').bind(st).run();
  const ko = (m) => vers('erreur:' + encodeURIComponent(m));
  if (!o || o.exp < Date.now()) return ko('Lien expiré : recommencez.');
  if (url.searchParams.get('error') || !url.searchParams.get('code')) return ko('Autorisation refusée sur Google.');
  const r = await fetch(G_TOKEN, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ code: url.searchParams.get('code'), client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, redirect_uri: retour(url), grant_type: 'authorization_code' }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) return ko('Google a refusé la connexion.');
  if (!String(j.scope || '').includes('drive.file')) return ko('Cochez l\'accès au Drive sur la page de Google, puis recommencez.');
  const H = { Authorization: 'Bearer ' + j.access_token };
  const old = await ligneFamille(env, o.fid); if (!old) return ko('Famille introuvable.');
  const rt = j.refresh_token || (old.drive_rt ? await dec(env, old.drive_rt) : '');
  if (!rt) return ko('Google n\'a pas donné d\'accès durable : retirez l\'app de votre compte Google (Sécurité → Applications tierces), puis recommencez.');
  const who = await fetch(G_DRIVE + '/about?fields=user(emailAddress)', { headers: H }).then((x) => x.json()).catch(() => ({}));
  const email = (who.user && who.user.emailAddress) || '';
  let dossier = old.drive_email === email ? old.drive_dossier : '';
  if (dossier) { const x = await fetch(`${G_DRIVE}/files/${encodeURIComponent(dossier)}?fields=id,trashed`, { headers: H }); const xj = await x.json().catch(() => ({})); if (!x.ok || xj.trashed) dossier = ''; }
  if (!dossier) {
    const x = await fetch(G_DRIVE + '/files?fields=id', { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'École à la maison (sauvegarde, ne pas supprimer)', mimeType: 'application/vnd.google-apps.folder' }) });
    const xj = await x.json().catch(() => ({})); if (!x.ok || !xj.id) return ko('Dossier impossible à créer sur le Drive.');
    dossier = xj.id;
  }
  await env.DB.prepare('UPDATE familles SET drive_rt = ?, drive_dossier = ?, drive_email = ?, drive_fichier = CASE WHEN drive_email = ? THEN drive_fichier ELSE NULL END, drive_erreur = NULL WHERE id = ?').bind(await enc(env, rt), dossier, email, email, o.fid).run();
  try { await copierDrive(env, o.fid); } catch (e) { return ko('Drive connecté, mais la première copie a échoué (' + e.message + ').'); }
  return vers('ok');
}
async function retirerDrive(env, fid) {
  const row = await ligneFamille(env, fid);
  if (row && row.drive_rt) { try { await fetch('https://oauth2.googleapis.com/revoke?token=' + encodeURIComponent(await dec(env, row.drive_rt)), { method: 'POST' }); } catch {} }
  await env.DB.prepare('UPDATE familles SET drive_rt = NULL, drive_fichier = NULL, drive_dossier = NULL, drive_email = NULL, drive_erreur = NULL WHERE id = ?').bind(fid).run();
}
// chaque nuit : la copie Drive des familles qui ont changé depuis
async function nuit(env) {
  const { results } = await env.DB.prepare('SELECT id FROM familles WHERE drive_rt IS NOT NULL AND maj > drive_copie').all();
  for (const r of results) { try { await copierDrive(env, r.id); } catch {} }
  await env.DB.prepare('DELETE FROM sessions WHERE exp < ?').bind(Date.now()).run();
}

// ---------- routes ----------
async function api(req, env, ctx, url) {
  const p = url.pathname, M = req.method;
  if (p === '/api/sante') return json({ ok: true, google: googlePret(env) });
  if (p === '/api/drive/retour' && M === 'GET') return retourGoogle(env, url);
  if (M !== 'GET' && req.headers.get('X-EAM') !== '1') fail(403, 'Requête refusée.'); // seule l'app peut écrire (protection CSRF)
  if (p === '/api/etat' && M === 'GET') return json(await vue(env, req, url));

  // --- familles ---
  if (p === '/api/inscription' && M === 'POST') {
    const d = await body(req); const r = await reglages(env);
    const id = String(d.id || '').trim().toLowerCase();
    for (const k of ['prenom', 'nom', 'tel', 'gmail', 'mdp']) if (!String(d[k] || '').trim()) fail(400, 'Remplissez tous les champs.');
    if (!ID.test(id)) fail(400, 'Identifiant : lettres minuscules, chiffres et tirets (2 à 30).');
    if (String(d.mdp).length < 6) fail(400, 'Mot de passe : 6 caractères minimum.');
    await essai(env, 'ip:' + (req.headers.get('CF-Connecting-IP') || '')); await rate(env, 'ip:' + (req.headers.get('CF-Connecting-IP') || ''));
    if (await ligneFamille(env, id)) fail(409, 'Cet identifiant est déjà pris. Choisissez-en un autre.');
    let parrain = String(d.parrain || '').trim().toLowerCase();
    if (parrain) { if (!r.affiliationActive) parrain = ''; else if (parrain === id || !(await ligneFamille(env, parrain))) fail(400, 'Ce code de parrainage n\'existe pas. Laissez-le vide ou corrigez-le.'); }
    const t = (x, n) => String(x || '').trim().slice(0, n);
    const f = { id, prenom: t(d.prenom, 60), nom: t(d.nom, 60), tel: t(d.tel, 30), gmail: t(d.gmail, 120), pin: '', parrain, creeLe: jour(),
      premiereActivation: null, installe: false, enfants: [], spectateurs: [], matieresPerso: [], preferences: { epreuve: 'hasard', heure: '18:00', jours: [1, 2, 3, 4, 5], epreuveMatieres: [], enfantEtoiles: true, enfantLecture: true, enfantChoixLibre: true } };
    await env.DB.prepare('INSERT INTO familles (id, mdp, parrain, data, maj) VALUES (?, ?, ?, ?, ?)').bind(id, await hacher(String(d.mdp)), parrain, JSON.stringify(f), Date.now()).run();
    return json({ ok: true, id }, 200, { 'Set-Cookie': await ouvrir(env, 'eam_f', id, 60) });
  }
  if (p === '/api/connexion' && M === 'POST') {
    const d = await body(req); const id = String(d.id || '').trim().toLowerCase();
    await essai(env, 'f:' + id);
    const row = ID.test(id) && await ligneFamille(env, id);
    if (!row || !(await verifier(String(d.mdp || ''), row.mdp))) { await rate(env, 'f:' + id); fail(401, 'Identifiant ou mot de passe incorrect.'); }
    return json({ ok: true, id }, 200, { 'Set-Cookie': await ouvrir(env, 'eam_f', id, 60) });
  }
  if (p === '/api/deconnexion' && M === 'POST') {
    const c = cookies(req); for (const n of ['eam_f', 'eam_t']) if (c[n]) await env.DB.prepare('DELETE FROM sessions WHERE jeton = ?').bind(await sha(c[n])).run();
    const h = new Headers(JSONH); h.append('Set-Cookie', fermer('eam_f')); h.append('Set-Cookie', fermer('eam_t'));
    return new Response('{"ok":true}', { headers: h });
  }
  if (p === '/api/tour/connexion' && M === 'POST') {
    const d = await body(req); const k = String(d.cle || '').trim();
    if (!env.ADMIN_KEY || env.ADMIN_KEY.trim().length < 16) fail(500, 'Clé ADMIN_KEY absente du serveur.');
    await essai(env, 'tour'); if (!memeCle(k, env.ADMIN_KEY.trim())) { await rate(env, 'tour'); fail(401, 'Clé incorrecte.'); }
    return json({ ok: true }, 200, { 'Set-Cookie': await ouvrir(env, 'eam_t', 'admin', 1) });
  }

  if (p.startsWith('/api/tour/')) {
    if ((await qui(env, req, 'eam_t')) !== 'admin') fail(401, 'Session de la tour expirée : reconnectez-vous.');
    if (p === '/api/tour/etat' && M === 'PUT') { await ecrireTour(env, await body(req)); return json({ ok: true }); }
    fail(404, 'Inconnu.');
  }

  const fid = await qui(env, req, 'eam_f');
  if (!fid) fail(401, 'Session expirée : reconnectez-vous.');
  if (p === '/api/famille' && M === 'PUT') { await ecrireFamille(env, ctx, fid, await body(req)); return json({ ok: true }); }
  if (p === '/api/cle' && M === 'POST') { const d = await body(req); return json({ ok: true, cle: await activerCle(env, fid, d.cle) }); }
  if (p === '/api/mdp' && M === 'POST') {
    const d = await body(req); if (String(d.mdp || '').length < 6) fail(400, 'Mot de passe : 6 caractères minimum.');
    await env.DB.prepare('UPDATE familles SET mdp = ? WHERE id = ?').bind(await hacher(String(d.mdp)), fid).run(); return json({ ok: true });
  }
  if (p === '/api/reclamer' && M === 'POST') {
    const r = await reglages(env); const pr = await parrainage(env, fid, r);
    if (!pr.peut) fail(400, 'Pas encore assez de nouveaux filleuls validés.');
    const x = { id: 'r' + Date.now().toString(36) + hasard(3, 'abcdefghjkmnpqrstuvwxyz23456789'), parrain: fid, periode: pr.p.nom, filleuls: pr.disponibles.slice(0, pr.seuil).map((f) => f.id), etat: 'demandee', le: jour(), cle: '' };
    await putRecl(env, x).run();
    if (!r.validationManuelle) await accorder(env, x, r);
    return json({ ok: true });
  }
  if (p === '/api/drive/debut' && M === 'POST') return json(await debutDrive(env, url, fid));
  if (p === '/api/drive' && M === 'DELETE') { await retirerDrive(env, fid); return json({ ok: true }); }
  if (p === '/api/drive/copier' && M === 'POST') { await copierDrive(env, fid); return json({ ok: true }); }
  fail(404, 'Inconnu.');
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/')) {
      try { return await api(req, env, ctx, url); }
      catch (e) { return json({ erreur: e instanceof Fail ? e.message : 'Erreur du serveur : ' + e.message }, e instanceof Fail ? e.status : 500); }
    }
    const r = await env.ASSETS.fetch(req);
    if (!(r.headers.get('Content-Type') || '').includes('text/html')) return r;
    // les pages : jamais en cache, et marquées « version serveur » (la démo GitHub Pages n'a pas cette marque et ne cherche aucun serveur)
    const h = new Headers(r.headers); h.set('Cache-Control', 'no-cache'); h.set('X-Content-Type-Options', 'nosniff'); h.set('Referrer-Policy', 'same-origin'); h.set('X-Frame-Options', 'DENY');
    return new HTMLRewriter().on('head', { element(e) { e.append('<meta name="eam-serveur" content="1">', { html: true }); } }).transform(new Response(r.body, { status: r.status, headers: h }));
  },
  async scheduled(event, env, ctx) { ctx.waitUntil(nuit(env).catch(() => {})); }
};
