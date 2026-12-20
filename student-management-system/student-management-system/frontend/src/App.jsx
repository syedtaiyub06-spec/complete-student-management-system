import { useEffect, useState, useCallback } from 'react';
import { getStudents, addStudent, updateStudent, deleteStudent } from './api';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';

export default function App() {
  const [students, setStudents] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  // debounce search
  useEffect(() => {
    const t = setTimeout(() => { setQuery(search); setPage(1); }, 350);
    return () => clearTimeout(t);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getStudents(query, page);
      setStudents(res.data);
      setTotal(res.total);
      setPages(res.pages || 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [query, page]);

  useEffect(() => { load(); }, [load]);

  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };

  const handleSave = async (data) => {
    if (editing) {
      await updateStudent(editing.id, data);
      flash('Student updated');
    } else {
      await addStudent(data);
      flash('Student added');
    }
    setFormOpen(false);
    setEditing(null);
    load();
  };

  const handleDelete = async (s) => {
    if (!window.confirm(`Delete ${s.name}? This cannot be undone.`)) return;
    try {
      await deleteStudent(s.id);
      flash('Student deleted');
      if (students.length === 1 && page > 1) setPage(page - 1); else load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main>
      <header>
        <div>
          <h1>Student Register</h1>
          <p className="sub">{total} {total === 1 ? 'student' : 'students'} on record</p>
        </div>
        <button className="primary" onClick={() => { setEditing(null); setFormOpen(true); }}>Add student</button>
      </header>

      <input
        className="search"
        type="search"
        placeholder="Search by name, email, course or phone"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search students"
      />

      {error && <p className="error" role="alert">{error}</p>}
      {loading ? <p className="empty">Loading…</p> : (
        <StudentTable
          students={students}
          onEdit={(s) => { setEditing(s); setFormOpen(true); }}
          onDelete={handleDelete}
        />
      )}

      {pages > 1 && (
        <nav className="pager" aria-label="Pagination">
          <button className="ghost" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button className="ghost" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
        </nav>
      )}

      {formOpen && (
        <StudentForm
          initial={editing}
          onSave={handleSave}
          onCancel={() => { setFormOpen(false); setEditing(null); }}
        />
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}
