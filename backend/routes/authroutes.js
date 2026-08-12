const express = require('express');
const router = express.Router();
const { signup, login } = require('../controllers/authController');

// Make sure signup and login are valid functions
router.post('/signup', signup);
router.post('/login', login);

module.exports = router;