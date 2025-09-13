const express = require('express');
const Counseling = require('../models/Counseling');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Get user's counseling sessions
router.get('/', protect, async (req, res) => {
  try {
    const sessions = await Counseling.find({ regNo: req.user.regNo })
      .sort({ appointmentDate: -1 });
    
    res.json({
      success: true,
      data: sessions
    });
  } catch (error) {
    console.error('Get sessions error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Book counseling session
router.post('/', protect, async (req, res) => {
  try {
    const session = await Counseling.create({
      regNo: req.user.regNo,
      name: req.user.name,
      ...req.body
    });

    res.status(201).json({
      success: true,
      message: 'Counseling session booked successfully',
      data: session
    });
  } catch (error) {
    console.error('Book session error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Cancel session
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const session = await Counseling.findOneAndUpdate(
      { _id: req.params.id, regNo: req.user.regNo },
      { status: 'cancelled' },
      { new: true }
    );

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    res.json({
      success: true,
      message: 'Session cancelled successfully',
      data: session
    });
  } catch (error) {
    console.error('Cancel session error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;