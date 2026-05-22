const express = require('express');
const session = require('express-session');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'ssrms_secret_key_2025',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 1000 * 60 * 60 * 8 }
}));

// Routes
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/students', require('./routes/students'));
app.use('/api/classes',  require('./routes/classes'));
app.use('/api/results',  require('./routes/results'));
app.use('/api/reports',  require('./routes/reports'));

app.get('/', (req, res) => {
  res.json({ message: 'SSRMS API is running', version: '1.0.0' });
});

app.listen(PORT, () => {
  console.log(`SSRMS backend running on http://localhost:${PORT}`);
});
