"""Test de bout en bout de la VERSION SERVEUR, contre le vrai Worker lancé en local (wrangler dev, port 8787).
Base vide au départ (relancer après : rm -rf .wrangler/state ; wrangler d1 execute … --local --file=server/schema.sql)."""
from playwright.sync_api import sync_playwright
import json, re
B = 'http://localhost:8787/'; S = '/home/claude/tests/shots/'; errs = []; nok = [0]
CLE = 'cle-de-test-locale-tres-longue'
def ok(c, m): print(('OK  ' if c else 'ÉCHEC ') + m); nok[0] += 0 if c else 1
def page(br, W=390, H=844):
    ctx = br.new_context(viewport={'width': W, 'height': H}); a = ctx.new_page()
    a.on('pageerror', lambda e: errs.append(str(e))); a.on('console', lambda m: errs.append(m.text) if m.type == 'error' and '401' not in m.text and '400' not in m.text and '403' not in m.text else None)
    a.on('dialog', lambda d: d.accept()); return ctx, a
def api(a, chemin, corps=None, methode='POST', xeam=True):
    return a.evaluate("""async ([c, b, m, x]) => { const r = await fetch(c, { method: m, credentials: 'same-origin', headers: { 'Content-Type': 'application/json', ...(x ? { 'X-EAM': '1' } : {}) }, body: b === null ? undefined : JSON.stringify(b) }); return [r.status, await r.text()]; }""", [chemin, corps, methode, xeam])
def inscrire(a, id, prenom, parrain=''):
    a.goto(B + '#/inscription' + ('?parrain=' + parrain if parrain else '')); a.wait_for_selector('[data-form=inscription]')
    for k, v in [('prenom', prenom), ('nom', 'Test'), ('tel', '0600000000'), ('gmail', id + '@gmail.com'), ('id', id), ('mdp', 'motdepasse1')]: a.fill(f'[data-form=inscription] [name={k}]', v)
    a.click('[data-form=inscription] button[type=submit]'); a.wait_for_function("location.hash.startsWith('#/cle')", timeout=8000)

with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    # ---------- 1. la tour ----------
    tc, t = page(br, 1280, 820); t.goto(B + 'tour/'); t.wait_for_selector('[data-form=ouvrir]')
    ok(t.locator('.demo-bar').count() == 0 and 'demo' not in t.inner_text('body').lower().replace('démo', ''), 'tour en ligne : ni bandeau ni clé de démo')
    t.fill('[name=cle]', 'mauvaise-cle'); t.click('[data-form=ouvrir] button'); t.wait_for_timeout(600)
    ok('incorrecte' in t.inner_text('body'), 'mauvaise clé refusée')
    t.fill('[name=cle]', CLE); t.click('[data-form=ouvrir] button'); t.wait_for_timeout(1200)
    ok(t.locator('nav').count() > 0 and 'Tour de contrôle' not in t.inner_text('h1'), 'bonne clé : la tour s\'ouvre')
    vide = t.evaluate("async () => { const D = await import('/js/store.js?v=21'); return [D.objectifsCatalogue().length, D.familles().length, Object.keys(D.matieresCatalogue()).length]; }")
    ok(vide[0] == 0 and vide[1] == 0 and vide[2] > 10, f'l\'app part vide (0 exercice, matières officielles seulement) {vide}')
    t.goto(B + 'tour/#/programmes'); t.wait_for_timeout(500); t.screenshot(path=S + 'S1-tour-programme-vide.png', full_page=True)
    # réglages + 2 clés + publication d'un programme (CP maths, avec réponses) par la couche de données de la tour
    codes = t.evaluate("""async () => { const D = await import('/js/store.js?v=21'); const E = await import('/js/echange.js?v=21');
      D.majReglages({ whatsapp: '33611111111', validationManuelle: false, seuil: 1 });
      const ks = D.genererCles({ du: D.jour(), au: D.ajouterJours(D.jour(), 365), prix: '29 €', nombre: 3 });
      const l = E.lireProgramme(JSON.stringify({ format: 'ecole-a-la-maison/programme', version: 1, niveau: 'CP', matiere: 'maths', chapitres: [
        { id: 'complements', theme: 'Nombres', periode: 1, titre: 'Compléments à 10', description: 'Trouver ce qui manque pour faire 10.', exercices: [{ texte: '7 + ? = 10', reponse: '3' }, { texte: '4 + ? = 10', reponse: '6' }, '5 + 5'] }] }), 'CP', D.matieresCatalogue());
      D.publierProgramme('CP', l.blocs); await D.enregistrer(); return ks.map((k) => k.code); }""")
    ok(len(codes) == 3, 'clés créées dans la tour')
    t.reload(); t.wait_for_timeout(1200)
    apres = t.evaluate("async () => { const D = await import('/js/store.js?v=21'); return [D.objectifsCatalogue().length, D.cles().length, D.reglages().whatsapp]; }")
    ok(apres == [1, 3, '33611111111'], f'après rechargement, tout est sur le serveur {apres}')

    # ---------- 2. une famille ----------
    fc, f = page(br); f.goto(B); f.wait_for_timeout(800)
    ok(f.locator('.demo-bar').count() == 0, 'app des familles : pas de bandeau de démo')
    inscrire(f, 'famille-a', 'Amina')
    st, _ = api(f, '/api/inscription', {'prenom': 'X', 'nom': 'Y', 'tel': '1', 'gmail': 'x@g.com', 'id': 'famille-a', 'mdp': 'motdepasse1'})
    ok(st == 409, 'identifiant déjà pris : refusé par le serveur')
    f.fill('[data-form=cle] [name=cle]', 'EAM-FAUX-FAUX-FAUX'); f.click('[data-form=cle] button[type=submit]'); f.wait_for_timeout(700)
    ok('existe pas' in f.inner_text('body'), 'clé inventée refusée')
    f.fill('[data-form=cle] [name=cle]', codes[0]); f.click('[data-form=cle] button[type=submit]'); f.wait_for_function("location.hash.includes('ok=')", timeout=8000)
    ok(True, 'clé activée')
    f.goto(B + '#/installation'); f.wait_for_selector('[data-form=inst-pin]'); f.fill('[name=pin]', '2468'); f.click('[data-form=inst-pin] button[type=submit]'); f.wait_for_selector('[data-form=inst-enfants]')
    f.fill('[data-form=inst-enfants] [name=prenom]', 'Lina'); f.select_option('[data-form=inst-enfants] [name=niveau]', 'CP'); f.click('[data-form=inst-enfants] button[type=submit]'); f.wait_for_selector('[data-form=inst-programme]')
    ok('1 chapitres' in f.inner_text('body') or '1 chapitre' in f.inner_text('body'), 'tuto : le programme publié par la tour est proposé')
    f.click('[data-form=inst-programme] button[type=submit]'); f.wait_for_timeout(600)
    f.goto(B + '#/profil'); f.wait_for_timeout(400); f.click('[data-act=profil-parent]'); f.wait_for_timeout(300)
    if f.locator('[name=pin]').count(): f.fill('[name=pin]', '2468'); f.keyboard.press('Enter'); f.wait_for_timeout(400)
    f.goto(B + '#/p/proposer/maths'); f.wait_for_timeout(500); f.click('text=Commencer'); f.wait_for_selector('.rep-zone')
    ok(f.locator('.rep-texte').inner_text() in ('3', '6', '10'), 'réponse du programme publié, côté parent')
    f.screenshot(path=S + 'S2-famille-exercice.png', full_page=True)
    f.click('[data-act=exo-res][data-ok="1"]'); f.wait_for_timeout(1500)
    # ---------- 3. un autre appareil : la progression est là ----------
    gc, g = page(br, 1280, 820); g.goto(B + '#/connexion'); g.wait_for_selector('[data-form=connexion]')
    g.fill('[name=id]', 'famille-a'); g.fill('[name=mdp]', 'faux-mdp'); g.click('[data-form=connexion] button[type=submit]'); g.wait_for_timeout(600)
    ok('incorrect' in g.inner_text('body'), 'mauvais mot de passe refusé')
    g.fill('[name=mdp]', 'motdepasse1'); g.click('[data-form=connexion] button[type=submit]'); g.wait_for_timeout(1500)
    prog = g.evaluate("async () => { const D = await import('/js/store.js?v=21'); const e = D.famille('famille-a').enfants[0]; return [e.prenom, Object.values(D.suivi(e.id).exos).filter((x) => x.etat === 'ok').length, D.famille('famille-a').pin]; }")
    ok(prog == ['Lina', 1, '2468'], f'autre appareil : enfant, exercice réussi et code parent retrouvés {prog}')
    g.goto(B + '#/profil'); g.wait_for_timeout(400); g.click('[data-act=profil-parent]'); g.wait_for_timeout(300)
    if g.locator('[name=pin]').count(): g.fill('[name=pin]', '2468'); g.keyboard.press('Enter'); g.wait_for_timeout(400)
    g.goto(B + '#/p/reglages'); g.wait_for_timeout(600)
    ok('Connecter mon Google Drive' in g.inner_text('body'), 'Compte : carte Google Drive')
    g.screenshot(path=S + 'S3-compte-drive.png', full_page=True)
    # ---------- 4. sécurité ----------
    st, txt = api(f, '/api/famille', {'famille': {'id': 'famille-a', 'premiereActivation': None, 'parrain': 'pirate', 'enfants': [], 'prenom': 'Amina'}}, 'PUT', False)
    ok(st == 403, 'écriture sans l\'en-tête de l\'app : refusée')
    me = json.loads(api(f, '/api/etat', None, 'GET')[1])
    fa = me['etat']['familles'][0]; fa2 = dict(fa, premiereActivation=None, parrain='pirate')
    st, _ = api(f, '/api/famille', {'famille': fa2}, 'PUT')
    me2 = json.loads(api(f, '/api/etat', None, 'GET')[1])['etat']['familles'][0]
    ok(st == 200 and me2['premiereActivation'] == fa['premiereActivation'] and me2['parrain'] == '', 'une famille ne peut pas changer sa date d\'activation ni son parrain')
    ok('mdp' not in me2 and len(me['etat']['cles']) == 1, 'la famille ne voit ni mot de passe ni les clés des autres')
    st, _ = api(f, '/api/tour/etat', {'reglages': {'prix': '0 €'}}, 'PUT')
    ok(st == 401, 'une famille ne peut pas écrire dans la tour')
    ctxv, v = page(br); v.goto(B); v.wait_for_timeout(500)
    st, _ = api(v, '/api/famille', {'suivis': {}}, 'PUT'); ok(st == 401, 'sans connexion : écriture refusée')
    pub = json.loads(api(v, '/api/etat', None, 'GET')[1])
    ok(pub['role'] is None and pub['etat']['familles'] == [] and pub['etat']['catalogue']['objectifs'] == [], 'sans connexion : aucune famille, aucun exercice')
    # ---------- 5. parrainage ----------
    hc, h = page(br); inscrire(h, 'famille-b', 'Bilal', parrain='famille-a')
    h.fill('[data-form=cle] [name=cle]', codes[1]); h.click('[data-form=cle] button[type=submit]'); h.wait_for_function("location.hash.includes('ok=')", timeout=8000)
    g.reload(); g.wait_for_timeout(1500)
    pr = g.evaluate("async () => { const D = await import('/js/store.js?v=21'); const p = D.parrainage('famille-a'); return [p.valides.length, p.peutReclamer]; }")
    ok(pr == [1, True], f'le parrain voit son filleul validé {pr}')
    st, _ = api(g, '/api/reclamer', {}); g.reload(); g.wait_for_timeout(1500)
    nk = g.evaluate("async () => { const D = await import('/js/store.js?v=21'); return D.clesDe('famille-a').map((k) => k.origine); }")
    ok(st == 200 and 'parrainage' in nk, f'récompense accordée par le serveur (validation automatique) {nk}')
    st, _ = api(g, '/api/reclamer', {}); ok(st == 400, 'pas de deuxième récompense')
    # ---------- 6. la tour voit tout, les mots de passe jamais ----------
    t.reload(); t.wait_for_timeout(1500)
    tv = t.evaluate("async () => { const D = await import('/js/store.js?v=21'); return [D.familles().map((f) => f.id).sort(), D.familles().some((f) => 'mdp' in f), D.reclamations().length]; }")
    ok(tv == [['famille-a', 'famille-b'], False, 1], f'la tour voit les 2 familles, sans mot de passe {tv}')
    t.goto(B + 'tour/#/famille/famille-a'); t.wait_for_timeout(600); t.screenshot(path=S + 'S4-tour-famille.png', full_page=True)
    ok('Afficher' not in t.inner_text('main') if t.locator('main').count() else True, 'fiche famille : aucun mot de passe à afficher')
    # ---------- 7. déconnexion ----------
    g.goto(B + '#/p/reglages'); g.wait_for_timeout(400); g.click('[data-act=deconnexion]'); g.wait_for_timeout(1500)
    st, _ = api(g, '/api/famille', {'suivis': {}}, 'PUT'); ok(st == 401, 'après déconnexion : plus d\'accès')
    br.close()
print('ERRS', errs); print('ÉCHECS', nok[0])
