exports.registerEvent = async (req, res) => {
  try {
    const { eventName } = req.body;

    // Fake registration
    res.json({
      message: `You are successfully registered for the '${eventName}' event!`,
      registrationId: Date.now()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to register for event.' });
  }
};
