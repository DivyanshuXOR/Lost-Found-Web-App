import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbPath = join(__dirname, '..', 'campus_lost_found.db');
const db = new Database(dbPath);

db.pragma('foreign_keys = ON');

// Database schema
const schema = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT,
  sap_id TEXT,
  branch TEXT,
  year TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS lost_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  subcategory TEXT,
  location TEXT,
  date_lost TEXT NOT NULL,
  image TEXT,
  contact_name TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  email TEXT NOT NULL,
  status TEXT DEFAULT 'active' CHECK(status IN ('active', 'found', 'closed')),
  views INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS found_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  subcategory TEXT,
  location TEXT NOT NULL,
  date_found TEXT NOT NULL,
  image TEXT NOT NULL,
  submitted_to_dept BOOLEAN DEFAULT 0,  email TEXT NOT NULL,  status TEXT DEFAULT 'unclaimed' CHECK(status IN ('unclaimed', 'claimed', 'collected')),
  views INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS collected_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  found_item_id INTEGER NOT NULL,
  claimer_id INTEGER NOT NULL,
  claimer_name TEXT NOT NULL,
  claimer_sap_id TEXT NOT NULL,
  claimer_branch TEXT NOT NULL,
  claimer_year TEXT NOT NULL,
  claimer_phone TEXT NOT NULL,
  claim_date TEXT DEFAULT CURRENT_TIMESTAMP,
  collected BOOLEAN DEFAULT 0,
  FOREIGN KEY (found_item_id) REFERENCES found_items(id),
  FOREIGN KEY (claimer_id) REFERENCES users(id)
);
`;

db.exec(schema);

console.log('✅ Database connected:', dbPath);

export default db;
