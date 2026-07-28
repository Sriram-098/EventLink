const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  profiles: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Profile', required: true }],
  timezone: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
