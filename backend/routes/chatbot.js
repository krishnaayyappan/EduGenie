const express = require('express');
const ChatHistory = require('../models/ChatHistory');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Get chat history
router.get('/history', protect, async (req, res) => {
  try {
    const history = await ChatHistory.find({
      regNo: req.user.regNo,
      isActive: true
    }).sort({ updatedAt: -1 });
    
    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    console.error('Get chat history error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Send message to chatbot
router.post('/message', protect, async (req, res) => {
  try {
    const { message, sessionId = Date.now().toString() } = req.body;

    // Simple AI response logic (replace with actual AI integration)
    const aiResponse = generateAIResponse(message);

    // Save to chat history
    let chatSession = await ChatHistory.findOne({
      sessionId,
      regNo: req.user.regNo
    });

    if (!chatSession) {
      chatSession = await ChatHistory.create({
        regNo: req.user.regNo,
        sessionId,
        messages: []
      });
    }

    chatSession.messages.push(
      { role: 'user', content: message },
      { role: 'assistant', content: aiResponse }
    );

    await chatSession.save();

    res.json({
      success: true,
      data: {
        response: aiResponse,
        sessionId: chatSession.sessionId
      }
    });
  } catch (error) {
    console.error('Chatbot error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Simple AI response function (replace with actual AI integration)
function generateAIResponse(message) {
  const responses = {
    greeting: "Hello! I'm EduGenie AI assistant. How can I help you with your studies today?",
    help: "I can help you with study planning, course information, campus services, and more!",
    default: "I understand. Is there anything specific you'd like help with regarding your studies or campus life?"
  };

  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
    return responses.greeting;
  } else if (lowerMessage.includes('help')) {
    return responses.help;
  } else {
    return responses.default;
  }
}

module.exports = router;