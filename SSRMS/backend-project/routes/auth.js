const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../db/connection');

// Register
router.post('/register', (req, res) => {
  const { firstname, lastname, username, gender, password } = req.body;
  if (!firstname || !lastname || !username || !gender || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const hashed = bcrypt.hashSync(password, 10);
  const sql = 'INSERT INTO users (firstname, lastname, username, gender, password) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [firstname, lastname, username, gender, hashed], (err) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ message: 'Username already exists' });
      }
      return res.status(500).json({ message: 'Server error', error: err.message });
    }
    res.status(201).json({ message: 'Account created successfully' });
  });
});

// Login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password required' });
  }

  db.query('SELECT * FROM users WHERE username = ?', [username], (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    if (results.length === 0) return res.status(401).json({ message: 'Invalid credentials' });

    const user = results[0];
    const match = bcrypt.compareSync(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    req.session.user = { id: user.id, username: user.username, firstname: user.firstname };
    res.json({ message: 'Login successful', user: req.session.user });
  });
});

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy();
  res.json({ message: 'Logged out' });
});

// Check session
router.get('/me', (req, res) => {
  if (req.session.user) {
    res.json({ loggedIn: true, user: req.session.user });
  } else {
    res.json({ loggedIn: false });
  }
});

module.exports = router;
