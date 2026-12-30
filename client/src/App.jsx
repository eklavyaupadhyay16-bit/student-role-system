import { useEffect, useState } from 'react';
import * as api from './api.js';

const emptyForm = { name: '', email: '', course: '', role_id: '' };

export default function App() {
  const [students, setStudents] = useState([]);
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  const loadStudents = async () => setStudents(await api.getStudents());

  // Load data from the API when the page opens
  useEffect(() => {
    Promise.all([api.getRoles(), api.getStudents()])
      .then(([r, s]) => { setRoles(r); setStudents(s); })
      .catch((e) => setError(e.message));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => { setForm(emptyForm); setEditingId(null); };

  // Runs an API action, then refreshes the table
  const run = async (action) => {
    try {
      setError('');
      await action();
      await loadStudents();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await run(() =>
      editingId ? api.updateStudent(editingId, form) : api.addStudent(form));
    if (ok) resetForm();
  };

  const handleEdit = ({ id, name, email, course, role_id }) => {
    setForm({ name, email, course, role_id });
    setEditingId(id);
  };

  const handleDelete = async (student) => {
    if (!window.confirm(`Delete ${student.name}?`)) return;
    const ok = await run(() => api.deleteStudent(student.id));
    if (ok && editingId === student.id) resetForm();
  };

  const visible = students.filter((s) =>
    `${s.name} ${s.email} ${s.course} ${s.role}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <main>
      <h1>Student Role Management System</h1>
      {error && <p className="error">{error}</p>}

      <form className="card" onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="course" placeholder="Course" value={form.course} onChange={handleChange} required />
        <select name="role_id" value={form.role_id} onChange={handleChange} required>
          <option value="">Select role</option>
          {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
        <button type="submit">{editingId ? 'Update' : 'Add Student'}</button>
        {editingId && <button type="button" className="secondary" onClick={resetForm}>Cancel</button>}
      </form>

      <div className="card">
        <input className="search" placeholder="Search students..." value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>Role</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {visible.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td><td>{s.name}</td><td>{s.email}</td><td>{s.course}</td><td>{s.role}</td>
                <td>
                  <button onClick={() => handleEdit(s)}>Edit</button>{' '}
                  <button className="danger" onClick={() => handleDelete(s)}>Delete</button>
                </td>
              </tr>
            ))}
            {visible.length === 0 && <tr><td colSpan="6">No students found</td></tr>}
          </tbody>
        </table>
      </div>
    </main>
  );
}
