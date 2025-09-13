exports.bookMeal = async (req, res) => {
  try {
    const { meal, date } = req.body;
    // Fake response
    res.json({
      message: `Meal '${meal}' booked successfully for ${date}!`,
      bookingId: Date.now()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to book meal.' });
  }
};
