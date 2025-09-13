const mongoose = require('mongoose');

const counselingSchema = new mongoose.Schema({
  regNo: {
    type: String,
    required: true,
    index: true
  },
  name: {
    type: String,
    required: true
  },
  sessionType: {
    type: String,
    enum: ['academic', 'career', 'personal', 'psychological', 'other'],
    required: true
  },
  counselor: {
    type: String,
    required: true
  },
  appointmentDate: {
    type: Date,
    required: true
  },
  timeSlot: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['scheduled', 'completed', 'cancelled', 'no-show'],
    default: 'scheduled'
  },
  notes: {
    type: String,
    default: ''
  },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high', 'emergency'],
    default: 'medium'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Counseling', counselingSchema);