import express from 'express'
import '../database/schema.js'
import db from '../database/db.js'

const app = express()
const PORT = 3001 // Can adjust which port to use here.

app.use(express.json())


// ---------- APIS ----------
app.get('/api/tasks', (req, res) => {

  // Work with the DB
  const tasks = db.prepare('SELECT * FROM tasks ORDER BY date DESC').all()

  // Returns all tasks
  res.json(tasks)
})

app.post('/api/tasks', (req, res) => {
    const {label, type, misc_data} = req.body

    // When Param error
    if (!label || !Number.isInteger(type) || type < 0 || type > 3){
        return res.status(400).json({ error: 'label is required and type must be an integer 0-3'})
    }

    // Insert new entry to into DB, result is the new id for task.
    const result = db
    .prepare('INSERT INTO tasks (label, type, misc_data) VALUES (?, ?, ?)')
    .run(label, type, misc_data ?? null)

    // Verifies if the new id is within the table now, returns a copy of the new entry.
    const created = db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid)

    // 201 is 'Created' code.
    res.status(201).json(created)
})

app.put('/api/tasks/:id', (req, res) => {
    // Extract id to update entry
    const id = Number(req.params.id)

    // Verify if id exists in Table, return 404 if not.
    const existing = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id)
    if (!existing) {
      return res.status(404).json({ error: 'Task not found' })
    }

    // Check if there's a new entry for each column/data. If not, retain existing.
    const label = req.body.label ?? existing.label
    const type = req.body.type ?? existing.type
    const misc_data = req.body.misc_data ?? existing.misc_data

    // Validates if anything is wrong.
    if (!label || !Number.isInteger(type) || type < 0 || type > 3)
    {
        return res.status(400).json({ error: 'label is required and type must be an integer 0-3' })
    }

    // Selects and updates the existing entry with new data.
    db.prepare('UPDATE tasks SET label = ?, type = ?, misc_data = ? WHERE id = ?')
    .run(label, type, misc_data, id)

    // Returns the whole entry for Frontend to refresh its copy.
    res.json(db.prepare('SELECT * FROM tasks WHERE id = ?').get(id))
})

app.delete('/api/tasks/:id', (req, res) => {
    // Extract id to update entry
    const id = Number(req.params.id)

    // Attempt to delete in DB.
    const result = db.prepare('DELETE FROM tasks WHERE id = ?').run(id)

    // Return 404 if did not exist.
    if (result.changes === 0)
    {
      return res.status(404).json({ error: 'Task not found' })
    }

    // Return 'Deleted' status code.
    res.status(204).end()
})

// ---------- END OF APIS ----------
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`)
})