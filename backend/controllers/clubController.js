exports.enrollClub = async (req, res) => {
  try {
    const { clubName } = req.body;

    // Fake enrollment
    res.json({
      message: `You have been enrolled in the '${clubName}' club successfully!`,
      enrollmentId: Date.now()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to enroll in club.' });
  }
};
