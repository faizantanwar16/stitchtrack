// User model (CommonJS)
// Represents a person in the stitch-track system.
// Fields:
//   name: required, trimmed string.
//   email: required, unique, lowercase, trimmed string.
//   password: required, minimum 6 characters.
// Timestamps (createdAt, updatedAt) are enabled via mongoose schemas.
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
