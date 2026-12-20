// Integration test — needs MySQL running with schema.sql loaded and .env configured.
// Run: npm test
const test = require('node:test');
const assert = require('node:assert');
const app = require('../app');
const pool = require('../db');

let server, base, createdId;
const email = `test_${Date.now()}@example.com`;

test.before(async () => {
  await new Promise((r) => { server = app.listen(0, r); });
  base = `http://localhost:${server.address().port}/api/students`;
});

test.after(async () => {
  server.close();
  await pool.end();
});

const json = (method, url, body) =>
  fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });

test('CREATE student', async () => {
  const res = await json('POST', base, { name: 'Test User', email, phone: '9999999999', course: 'BCA', year: 1 });
  assert.strictEqual(res.status, 201);
  createdId = (await res.json()).id;
});

test('duplicate email is rejected', async () => {
  const res = await json('POST', base, { name: 'Test User', email, phone: '9999999999', course: 'BCA', year: 1 });
  assert.strictEqual(res.status, 409);
});

test('SEARCH finds student', async () => {
  const res = await fetch(`${base}?search=${encodeURIComponent(email)}`);
  const body = await res.json();
  assert.ok(body.total >= 1);
});

test('UPDATE student', async () => {
  const res = await json('PUT', `${base}/${createdId}`, { name: 'Updated', email, phone: '9999999999', course: 'MCA', year: 2 });
  assert.strictEqual(res.status, 200);
});

test('DELETE student', async () => {
  const res = await json('DELETE', `${base}/${createdId}`);
  assert.strictEqual(res.status, 200);
  const again = await fetch(`${base}/${createdId}`);
  assert.strictEqual(again.status, 404);
});
