import db from './db.js'

const { total } = db.prepare('SELECT COUNT(*) AS total FROM tasks').get()

if (total === 0) {
  const insert = db.prepare('INSERT INTO tasks (label, type, misc_data) VALUES (?, ?, ?)')

  insert.run('TestDataA', 0, 'Just some description. A Sample Data stuff.')
  insert.run('TestDataB', 1, 'Just some description. A Sample Data stuff.')
  insert.run('TestDataC', 3, 'Just some description. A Sample Data stuff.')
  insert.run('TestDataD', 2, 'Just some description. A Sample Data stuff.')
}