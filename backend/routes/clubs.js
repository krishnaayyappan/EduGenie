const express = require('express');
const Club = require('../models/Club');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Get all clubs
router.get('/', async (req, res) => {
  try {
    const clubs = await Club.find().select('-members -events');
    
    res.json({
      success: true,
      data: clubs
    });
  } catch (error) {
    console.error('Get clubs error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Get club details
router.get('/:id', async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    
    if (!club) {
      return res.status(404).json({
        success: false,
        message: 'Club not found'
      });
    }

    res.json({
      success: true,
      data: club
    });
  } catch (error) {
    console.error('Get club error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Join club
router.post('/:id/join', protect, async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    
    if (!club) {
      return res.status(404).json({
        success: false,
        message: 'Club not found'
      });
    }

    // Check if already a member
    const isMember = club.members.some(member => 
      member.regNo === req.user.regNo
    );

    if (isMember) {
      return res.status(400).json({
        success: false,
        message: 'Already a member of this club'
      });
    }

    club.members.push({
      regNo: req.user.regNo,
      role: 'member'
    });

    await club.save();

    res.json({
      success: true,
      message: 'Joined club successfully'
    });
  } catch (error) {
    console.error('Join club error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;