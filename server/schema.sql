-- Base D1 de l'app (Cloudflare de l'administration). Uniquement des CREATE … IF NOT EXISTS : relancer le déploiement ne touche jamais aux données.
-- Réglages, matières, programmes publiés (un enregistrement par classe), documents Éducol : table kv.
CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL);
-- Familles : mot de passe haché (PBKDF2), fiche (data, JSON), suivi des enfants (suivis, JSON) et sa copie sur le Google Drive de la famille.
CREATE TABLE IF NOT EXISTS familles (
  id TEXT PRIMARY KEY, mdp TEXT NOT NULL, parrain TEXT NOT NULL DEFAULT '', data TEXT NOT NULL, suivis TEXT NOT NULL DEFAULT '{}',
  maj INTEGER NOT NULL DEFAULT 0, drive_rt TEXT, drive_dossier TEXT, drive_fichier TEXT, drive_email TEXT,
  drive_copie INTEGER NOT NULL DEFAULT 0, drive_erreur TEXT
);
CREATE INDEX IF NOT EXISTS familles_parrain ON familles (parrain);
CREATE TABLE IF NOT EXISTS cles (code TEXT PRIMARY KEY, famille TEXT NOT NULL DEFAULT '', data TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS cles_famille ON cles (famille);
CREATE TABLE IF NOT EXISTS reclamations (id TEXT PRIMARY KEY, parrain TEXT NOT NULL, data TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS reclamations_parrain ON reclamations (parrain);
-- Sessions : seule l'empreinte du jeton est gardée. qui = identifiant de la famille, « admin » ou « spectateur:<famille> ».
CREATE TABLE IF NOT EXISTS sessions (jeton TEXT PRIMARY KEY, qui TEXT NOT NULL, exp INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS oauth (etat TEXT PRIMARY KEY, fid TEXT NOT NULL, exp INTEGER NOT NULL);
-- Essais de connexion ratés (anti-devinette : 8 essais par quart d'heure et par identifiant).
CREATE TABLE IF NOT EXISTS essais (k TEXT PRIMARY KEY, n INTEGER NOT NULL, exp INTEGER NOT NULL);
