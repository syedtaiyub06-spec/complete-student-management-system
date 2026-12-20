const test = require('node:test');
const assert = require('node:assert');
const { validateStudent } = require('../validate');

const good = { name: 'Arun Kumar', email: 'arun@example.com', phone: '9876543210', course: 'BCA', year: 2 };

test('accepts a valid student', () => {
  assert.strictEqual(validateStudent(good).errors.length, 0);
});

test('rejects bad email', () => {
  assert.ok(validateStudent({ ...good, email: 'wrong' }).errors.length > 0);
});

test('rejects bad phone', () => {
  assert.ok(validateStudent({ ...good, phone: '123' }).errors.length > 0);
});

test('rejects bad year', () => {
  assert.ok(validateStudent({ ...good, year: 9 }).errors.length > 0);
});

test('rejects empty name', () => {
  assert.ok(validateStudent({ ...good, name: ' ' }).errors.length > 0);
});
