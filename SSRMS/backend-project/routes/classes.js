const express = require('express');
const router = express.Router();
const db = require('../db/connection');

// Get all classes
router.get('/', (req, res) => {
  db.query('SELECT * FROM class ORDER BY classCode', (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
});

// Add class
router.post('/', (req, res) => {
  const { classCode, className, classTeacher, academicYear } = req.body;
  if (!classCode || !className || !classTeacher || !academicYear) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  const sql = 'INSERT INTO class (classCode, className, classTeacher, academicYear) VALUES (?, ?, ?, ?)';
  db.query(sql, [classCode, className, classTeacher, academicYear], (err) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'Class code already exists' });
      return res.status(500).json({ message: err.message });
    }
    res.status(201).json({ message: 'Class added successfully' });
  });
});

module.exports = router;
