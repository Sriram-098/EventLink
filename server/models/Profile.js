const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  timezone: { type: String, default: 'America/New_York' }
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);
