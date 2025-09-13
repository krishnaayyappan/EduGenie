const mongoose = require('mongoose');

const plannerSchema = new mongoose.Schema({
  regNo: {
    type: String,
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  dueDate: {
    type: Date,
    required: true
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending'
  },
  category: {
    type: String,
    enum: ['assignment', 'exam', 'project', 'personal', 'other'],
    default: 'other'
  },
  reminders: [{
    type: Date
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Planner', plannerSchema);