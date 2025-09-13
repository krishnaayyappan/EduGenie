exports.createPlan = async (req, res) => {
  try {
    const { subject, tasks } = req.body;

    // Fake plan
    res.json({
      message: `Study plan for '${subject}' created successfully!`,
      planId: Date.now(),
      tasks
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create study plan.' });
  }
};
