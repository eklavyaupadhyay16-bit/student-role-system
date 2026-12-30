import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

// Checks the request body and returns the values in column order, or null
function readStudent(body = {}) {
  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const course = String(body.course ?? '').trim();
  const roleId = Number(body.role_id);
  if (!name || !email.includes('@') || !course || !Number.isInteger(roleId)) return null;
  return [name, email, course, roleId];
}

const invalid = { message: 'Name, a valid email, course and role are required' };

app.get('/api/roles', async (req, res) => {
  const [rows] = await db.query('SELECT id, name FROM roles ORDER BY id');
  res.json(rows);
});

app.get('/api/students', async (req, res) => {
  const [rows] = await db.query(
    `SELECT s.id, s.name, s.email, s.course, s.role_id, r.name AS role
     FROM students s JOIN roles r ON r.id = s.role_id
     ORDER BY s.id`
  );
  res.json(rows);
});

app.post('/api/students', async (req, res) => {
  const values = readStudent(req.body);
  if (!values) return res.status(400).json(invalid);
  const [result] = await db.execute(
    'INSERT INTO students (name, email, course, role_id) VALUES (?, ?, ?, ?)', values);
  res.status(201).json({ id: result.insertId });
});

app.put('/api/students/:id', async (req, res) => {
  const values = readStudent(req.body);
  if (!values) return res.status(400).json(invalid);
  const [result] = await db.execute(
    'UPDATE students SET name = ?, email = ?, course = ?, role_id = ? WHERE id = ?',
    [...values, req.params.id]);
  if (!result.affectedRows) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Updated' });
});

app.delete('/api/students/:id', async (req, res) => {
  const [result] = await db.execute('DELETE FROM students WHERE id = ?', [req.params.id]);
  if (!result.affectedRows) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Deleted' });
});

// Express 5 sends errors from async routes here
app.use((err, req, res, next) => {
  if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'That email is already registered' });
  if (err.code === 'ER_NO_REFERENCED_ROW_2') return res.status(400).json({ message: 'That role does not exist' });
  console.error(err);
  res.status(500).json({ message: 'Server error. Check the server terminal.' });
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));
