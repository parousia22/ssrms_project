const express = require('express');
const router = express.Router();
const db = require('../db/connection');

// Get all students
router.get('/', (req, res) => {
  const sql = `
    SELECT s.*, c.className FROM student s
    JOIN class c ON s.classCode = c.classCode
    ORDER BY s.studentID DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
});

// Add student
router.post('/', (req, res) => {
  const { firstName, lastName, gender, dateOfBirth, classCode } = req.body;
  if (!firstName || !lastName || !gender || !dateOfBirth || !classCode) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  const sql = 'INSERT INTO student (firstName, lastName, gender, dateOfBirth, classCode) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [firstName, lastName, gender, dateOfBirth, classCode], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(201).json({ message: 'Student added', studentID: result.insertId });
  });
});

module.exports = router;
