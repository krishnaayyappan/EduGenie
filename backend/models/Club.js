const mongoose = require('mongoose');

const clubSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['technical', 'cultural', 'sports', 'literary', 'social'],
    required: true
  },
  facultyInCharge: {
    type: String,
    required: true
  },
  meetingSchedule: {
    day: String,
    time: String,
    venue: String
  },
  members: [{
    regNo: String,
    joinedAt: {
      type: Date,
      default: Date.now
    },
    role: {
      type: String,
      enum: ['member', 'core', 'head'],
      default: 'member'
    }
  }],
  events: [{
    title: String,
    date: Date,
    description: String
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Club', clubSchema);