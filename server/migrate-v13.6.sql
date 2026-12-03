-- One-time move to version 13.6 (run once, before deploying the 13.6 server):
--   npx wrangler d1 execute daily-checklist --remote --file migrate-v13.6.sql
CREATE TABLE IF NOT EXISTS help_images (help_id INTEGER PRIMARY KEY, data TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS timers (id INTEGER PRIMARY KEY AUTOINCREMENT, person_id TEXT NOT NULL, ends INTEGER NOT NULL, minutes INTEGER NOT NULL, sent INTEGER NOT NULL DEFAULT 0);
