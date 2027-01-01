import db from './db.js'

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY,
    label TEXT NOT NULL,
    date TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    misc_data TEXT,
    type INTEGER NOT NULL CHECK (type BETWEEN 0 AND 3)
  )
`)