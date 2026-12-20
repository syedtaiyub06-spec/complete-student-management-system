import { useState } from 'react';

const empty = { name: '', email: '', phone: '', course: '', year: 1 };

export default function StudentForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || empty);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const editing = Boolean(initial);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onSave({ ...form, year: Number(form.year) });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="overlay" onClick={onCancel}>
      <form className="dialog" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <h2>{editing ? 'Edit student' : 'Add student'}</h2>

        <label>Full name
          <input name="name" value={form.name} onChange={change} required autoFocus />
        </label>
        <label>Email
          <input name="email" type="email" value={form.email} onChange={change} required />
        </label>
        <div className="row">
          <label>Phone
            <input name="phone" value={form.phone} onChange={change} inputMode="numeric" maxLength={10} required />
          </label>
          <label>Year
            <select name="year" value={form.year} onChange={change}>
              {[1, 2, 3, 4, 5, 6].map((y) => <option key={y} value={y}>Year {y}</option>)}
            </select>
          </label>
        </div>
        <label>Course
          <input name="course" value={form.course} onChange={change} required />
        </label>

        {error && <p className="error" role="alert">{error}</p>}

        <div className="actions">
          <button type="button" className="ghost" onClick={onCancel}>Cancel</button>
          <button type="submit" className="primary" disabled={saving}>
            {saving ? 'Saving…' : editing ? 'Save changes' : 'Add student'}
          </button>
        </div>
      </form>
    </div>
  );
}
