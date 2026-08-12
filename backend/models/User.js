const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    division: {
      type: String,
      required: true,
    },
    year: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['Admin', 'Supervisor', 'User'],
      default: 'User',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);