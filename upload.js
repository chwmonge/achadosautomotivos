import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database(path.join(__dirname, '..', 'achados.db'));

db.pragma('journal_mode = WAL');

db.exec(`
CREATE TABLE IF NOT EXISTS cars (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  year TEXT,
  price TEXT,
  km TEXT,
  transmission TEXT CHECK(transmission IN ('Manual','Automático')) NOT NULL,
  description TEXT,
  image_url TEXT,
  featured INTEGER DEFAULT 0,
  hero_order INTEGER DEFAULT NULL,
  below_fipe INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS testimonials (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  rating INTEGER DEFAULT 5,
  comment TEXT NOT NULL,
  photo_url TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
`);

export default db;
