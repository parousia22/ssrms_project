const express = require('express');
const router = express.Router();
const db = require('../db/connection');

// Monthly Student Results Report
// Returns: FirstName, LastName, ClassName, TotalMarks, Percentage, Grade, Rank
router.get('/monthly', (req, res) => {
  const { term } = req.query;
  let sql = `
    SELECT
      s.firstName,
      s.lastName,
      c.className,
      r.totalMarks,
      r.percentage,
      r.grade,
      r.term,
      RANK() OVER (PARTITION BY r.term ORDER BY r.totalMarks DESC) AS rank_position
    FROM result r
    JOIN student s ON r.studentID = s.studentID
    JOIN class c ON r.classCode = c.classCode
  `;
  const params = [];
  if (term) {
    sql += ' WHERE r.term = ?';
    params.push(term);
  }
  sql += ' ORDER BY rank_position ASC';

  db.query(sql, params, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
});

module.exports = router;
