exports.bookSession = async (req, res) => {
  try {
    const { counselor, date, time } = req.body;

    // Fake session booking
    res.json({
      message: `Your counseling session with ${counselor} is booked on ${date} at ${time}.`,
      sessionId: Date.now()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to book counseling session.' });
  }
};
