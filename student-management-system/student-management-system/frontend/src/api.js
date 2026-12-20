const BASE = `${import.meta.env.VITE_API_URL || ''}/api/students`;

async function request(url, options) {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.message || 'Something went wrong.');
  return body;
}

export const getStudents = (search = '', page = 1, limit = 8) =>
  request(`${BASE}?search=${encodeURIComponent(search)}&page=${page}&limit=${limit}`);
export const addStudent = (s) => request(BASE, { method: 'POST', body: JSON.stringify(s) });
export const updateStudent = (id, s) => request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(s) });
export const deleteStudent = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
