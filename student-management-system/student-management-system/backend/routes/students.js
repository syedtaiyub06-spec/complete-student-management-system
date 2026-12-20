const express = require('express');
const pool = require('../db');
const { validateStudent } = require('../validate');

const router = express.Router();

// READ (list + search + pagination)  GET /api/students?search=arun&page=1&limit=10
router.get('/', async (req, res) => {
  try {
    const search = (req.query.search || '').trim();
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));
    const offset = (page - 1) * limit;

    const like = `%${search}%`;
    const where = search
      ? 'WHERE name LIKE ? OR email LIKE ? OR course LIKE ? OR phone LIKE ?'
      : '';
    const params = search ? [like, like, like, like] : [];

    const [[{ total }]] = await pool.query(`SELECT COUNT(*) AS total FROM students ${where}`, params);
    const [rows] = await pool.query(
      `SELECT * FROM students ${where} ORDER BY id DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({ data: rows, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch students.' });
  }
});

// READ one
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Student not found.' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch student.' });
  }
});

// CREATE
router.post('/', async (req, res) => {
  const { errors, data } = validateStudent(req.body);
  if (errors.length) return res.status(400).json({ message: errors.join(' '), errors });
  try {
    const [result] = await pool.query(
      'INSERT INTO students (name, email, phone, course, year) VALUES (?, ?, ?, ?, ?)',
      [data.name, data.email, data.phone, data.course, data.year]
    );
    res.status(201).json({ id: result.insertId, ...data });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'A student with this email already exists.' });
    console.error(err);
    res.status(500).json({ message: 'Failed to add student.' });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  const { errors, data } = validateStudent(req.body);
  if (errors.length) return res.status(400).json({ message: errors.join(' '), errors });
  try {
    const [result] = await pool.query(
      'UPDATE students SET name=?, email=?, phone=?, course=?, year=? WHERE id=?',
      [data.name, data.email, data.phone, data.course, data.year, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Student not found.' });
    res.json({ id: Number(req.params.id), ...data });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'A student with this email already exists.' });
    console.error(err);
    res.status(500).json({ message: 'Failed to update student.' });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM students WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Student not found.' });
    res.json({ message: 'Student deleted.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete student.' });
  }
});

module.exports = router;
