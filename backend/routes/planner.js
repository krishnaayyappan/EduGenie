const express = require('express');
const Planner = require('../models/Planner');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Get all tasks for a user
router.get('/', protect, async (req, res) => {
  try {
    const tasks = await Planner.find({ regNo: req.user.regNo }).sort({ dueDate: 1 });
    
    res.json({
      success: true,
      data: tasks
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Create new task
router.post('/', protect, async (req, res) => {
  try {
    const task = await Planner.create({
      regNo: req.user.regNo,
      ...req.body
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Update task
router.put('/:id', protect, async (req, res) => {
  try {
    const task = await Planner.findOneAndUpdate(
      { _id: req.params.id, regNo: req.user.regNo },
      req.body,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.json({
      success: true,
      message: 'Task updated successfully',
      data: task
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Delete task
router.delete('/:id', protect, async (req, res) => {
  try {
    const task = await Planner.findOneAndDelete({
      _id: req.params.id,
      regNo: req.user.regNo
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;