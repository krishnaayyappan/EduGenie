const generateToken = require('../utils/generateToken');

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  // Fake login response
  if (email && password) {
    res.json({
      _id: 'demo_user_id',
      name: 'Demo User',
      email,
      role: 'student',
      token: generateToken('demo_user_id'),
    });
  } else {
    res.status(400).json({ message: 'Invalid credentials (fake error)' });
  }
};

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  if (name && email && password) {
    res.status(201).json({
      _id: 'demo_user_id',
      name,
      email,
      role: 'student',
      token: generateToken('demo_user_id'),
    });
  } else {
    res.status(400).json({ message: 'Missing fields (fake error)' });
  }
};

module.exports = { loginUser, registerUser };
