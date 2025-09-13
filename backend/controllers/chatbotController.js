exports.chatbotResponse = async (req, res) => {
  try {
    const { message } = req.body;

    // Fake AI responses
    let reply = "Sorry, I didn't get that!";
    if (message.toLowerCase().includes('hi')) reply = 'Hello! I am EduGenie, your AI assistant 🤖';
    else if (message.toLowerCase().includes('study')) reply = 'Let’s make a study plan today!';
    else if (message.toLowerCase().includes('cafeteria')) reply = 'Do you want to book your meal?';
    
    res.json({ reply });
  } catch (error) {
    res.status(500).json({ error: 'Chatbot error.' });
  }
};
