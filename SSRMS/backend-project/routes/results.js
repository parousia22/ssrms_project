const express = require('express');
const router = express.Router();
const db = require('../db/connection');

function computeGrade(percentage) {
  if (percentage >= 80) return 'A';
  if (percentage >= 65) return 'B';
  if (percentage >= 50) return 'C';
  if (percentage >= 40) return 'D';
  return 'F';
}

// Get all results
router.get('/', (req, res) => {
  const sql = `
    SELECT r.*, s.firstName, s.lastName, c.className
    FROM result r
    JOIN student s ON r.studentID = s.studentID
    JOIN class c ON r.classCode = c.classCode
    ORDER BY r.resultID DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
});

// Get single result
router.get('/:id', (req, res) => {
  const sql = `
    SELECT r.*, s.firstName, s.lastName, c.className
    FROM result r
    JOIN student s ON r.studentID = s.studentID
    JOIN class c ON r.classCode = c.classCode
    WHERE r.resultID = ?
  `;
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Result not found' });
    res.json(results[0]);
  });
});

// Add result
router.post('/', (req, res) => {
  const { mathsMark, scienceMark, englishMark, kinyarwandaMark, socialsMark, term, studentID, classCode } = req.body;
  if (!mathsMark || !scienceMark || !englishMark || !kinyarwandaMark || !socialsMark || !term || !studentID || !classCode) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  const percentage = (parseFloat(mathsMark) + parseFloat(scienceMark) + parseFloat(englishMark) + parseFloat(kinyarwandaMark) + parseFloat(socialsMark)) / 5;
  const grade = computeGrade(percentage);
  const sql = 'INSERT INTO result (mathsMark, scienceMark, englishMark, kinyarwandaMark, socialsMark, term, grade, studentID, classCode) VALUES (?,?,?,?,?,?,?,?,?)';
  db.query(sql, [mathsMark, scienceMark, englishMark, kinyarwandaMark, socialsMark, term, grade, studentID, classCode], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(201).json({ message: 'Result added', resultID: result.insertId });
  });
});

// Update result
router.put('/:id', (req, res) => {
  const { mathsMark, scienceMark, englishMark, kinyarwandaMark, socialsMark, term } = req.body;
  const percentage = (parseFloat(mathsMark) + parseFloat(scienceMark) + parseFloat(englishMark) + parseFloat(kinyarwandaMark) + parseFloat(socialsMark)) / 5;
  const grade = computeGrade(percentage);
  const sql = 'UPDATE result SET mathsMark=?, scienceMark=?, englishMark=?, kinyarwandaMark=?, socialsMark=?, term=?, grade=? WHERE resultID=?';
  db.query(sql, [mathsMark, scienceMark, englishMark, kinyarwandaMark, socialsMark, term, grade, req.params.id], (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: 'Result updated' });
  });
});

// Delete result
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM result WHERE resultID = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: 'Result deleted' });
  });
});

module.exports = router;
