const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: String,
  bio: String,
  photoUrl: String,
  socialLinks: {
    facebook: String,
    website: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Author', authorSchema);