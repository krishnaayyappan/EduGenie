const express = require('express');
const Cafeteria = require('../models/Cafeteria');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Get user's meal bookings
router.get('/', protect, async (req, res) => {
  try {
    const bookings = await Cafeteria.find({ regNo: req.user.regNo })
      .sort({ bookingDate: -1 });
    
    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Book a meal
router.post('/', protect, async (req, res) => {
  try {
    const booking = await Cafeteria.create({
      regNo: req.user.regNo,
      ...req.body
    });

    res.status(201).json({
      success: true,
      message: 'Meal booked successfully',
      data: booking
    });
  } catch (error) {
    console.error('Book meal error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Cancel booking
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Cafeteria.findOneAndUpdate(
      { _id: req.params.id, regNo: req.user.regNo },
      { status: 'cancelled' },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: booking
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;