// server.js
const express = require('express');
const app = express();

// middleware to parse JSON bodies
app.use(express.json());

// In-memory "database" (resets when the server restarts)
let students = [
  { id: 1, name: 'Alice', major: 'CS' },
  { id: 2, name: 'Bob', major: 'Math' }
];
let nextId = 3;

/**
 * Health check
 */
app.get('/', (req, res) => {
  res.send({ status: 'ok', message: 'Student API is running' });
});

/**
 * GET /api/students
 * Returns all students
 */
app.get('/api/students', (req, res) => {
  res.status(200).json(students);
});

/**
 * GET /api/students/:id
 * Returns one student by id
 */
app.get('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const found = students.find(s => s.id === id);
  if (!found) return res.status(404).json({ error: 'Student not found' });
  res.json(found);
});

/**
 * POST /api/students
 * Creates a student
 * body: { "name": "Carol", "major": "Physics" }
 */
app.post('/api/students', (req, res) => {
  const { name, major } = req.body || {};
  if (!name || !major) {
    return res.status(400).json({ error: 'name and major are required' });
  }
  const newStudent = { id: nextId++, name, major };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

/**
 * PATCH /api/students/:id
 * Partially updates a student
 * body can include any of: { "name": "...", "major": "..." }
 */
app.patch('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = students.findIndex(s => s.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Student not found' });

  const updates = req.body || {};
  students[idx] = { ...students[idx], ...updates };
  res.json(students[idx]);
});

/**
 * DELETE /api/students/:id
 * Deletes a student
 */
app.delete('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = students.findIndex(s => s.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Student not found' });

  const removed = students.splice(idx, 1)[0];
  res.json({ deleted: removed });
});

// start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server listening on http://localhost:${PORT}`);
});
