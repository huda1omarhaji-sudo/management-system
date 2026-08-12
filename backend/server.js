const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Memory store holding user accounts
let users = [];

// POST: Register / Sign Up Endpoint
app.post('/api/auth/signup', (req, res) => {
  const { username, email, password, role } = req.body;

  if (!username ||!email ||!password) {
    return res.status(400).json({ message: 'Username, email, and password are required.' });
  }

  const newUser = {
    id: Date.now().toString(),
    username,
    email,
    password,
    role: role || 'user',
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  console.log('User registered successfully:', newUser);
  res.status(201).json({ message: 'User registered successfully!', user: newUser });
});

// GET: Retrieve all users
app.get('/api/users', (req, res) => {
  res.json(users);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`User Management API running on port ${PORT}`);
});