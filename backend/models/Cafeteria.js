const mongoose = require('mongoose');

const cafeteriaSchema = new mongoose.Schema({
  regNo: {
    type: String,
    required: true,
    index: true
  },
  mealType: {
    type: String,
    enum: ['breakfast', 'lunch', 'dinner', 'snacks'],
    required: true
  },
  foodItem: {
    type: String,
    required: true,
    trim: true
  },
  canteen: {
    type: String,
    enum: ['main', 'north', 'south', 'east', 'west'],
    default: 'main'
  },
  bookingDate: {
    type: Date,
    required: true
  },
  timeSlot: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['booked', 'cancelled', 'consumed'],
    default: 'booked'
  },
  specialInstructions: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Cafeteria', cafeteriaSchema);