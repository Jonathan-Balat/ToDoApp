import Database from 'better-sqlite3'
import { join } from 'node:path'

const dbPath = join(import.meta.dirname, 'todo.db')
const db = new Database(dbPath)
export default db