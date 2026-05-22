const Message = require('../models/Message');
const mockStore = require('../config/mockStore');
const { getDBMode } = require('../config/db');
const nodemailer = require('nodemailer');

// @desc    Get all contact messages
// @route   GET /api/messages
// @access  Private
const getMessages = async (req, res) => {
  try {
    if (getDBMode()) {
      const messages = mockStore.getMessages();
      // Sort messages descending by creation date
      const sorted = [...messages].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.status(200).json({ success: true, count: sorted.length, data: sorted });
    } else {
      const messages = await Message.find().sort({ createdAt: -1 });
      return res.status(200).json({ success: true, count: messages.length, data: messages });
    }
  } catch (error) {
    console.error('Error fetching messages:', error);
    return res.status(500).json({ success: false, message: 'Server error while retrieving messages' });
  }
};

// @desc    Create contact message submission
// @route   POST /api/messages
// @access  Public
const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Please provide name, email, and message' });
    }

    const messageData = {
      name,
      email,
      subject: subject || 'Portfolio Contact Inquiry',
      message
    };

    let newMessage;
    if (getDBMode()) {
      newMessage = mockStore.addMessage(messageData);
    } else {
      newMessage = await Message.create(messageData);
    }

    // Try sending email if nodemailer SMTP parameters are set
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    const emailTo = process.env.EMAIL_TO || 'kocherlaravikumar@example.com';

    if (emailUser && emailPass) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: emailUser,
            pass: emailPass
          }
        });

        const mailOptions = {
          from: `"Portfolio Contact Form" <${emailUser}>`,
          to: emailTo,
          subject: `Portfolio Alert: ${subject || 'New Contact Request'}`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #ddd; border-radius: 8px;">
              <h2 style="color: #6366f1; border-bottom: 2px solid #6366f1; padding-bottom: 10px;">New Portfolio Contact</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
              <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #6366f1; margin: 15px 0; border-radius: 4px;">
                <p style="margin: 0; line-height: 1.6; white-space: pre-wrap;">${message}</p>
              </div>
              <p style="font-size: 12px; color: #777; margin-top: 25px;">Sent from Kocherla Ravi Kumar's Developer Portfolio API</p>
            </div>
          `
        };

        await transporter.sendMail(mailOptions);
        console.log(`✉️ Real-time Email notification dispatched successfully to ${emailTo}`);
      } catch (mailError) {
        console.warn('⚠️ SMTP Nodemailer warning (non-fatal):', mailError.message);
      }
    }

    return res.status(201).json({
      success: true,
      message: 'Message saved successfully!',
      data: newMessage
    });
  } catch (error) {
    console.error('Error saving message:', error);
    return res.status(500).json({ success: false, message: 'Server error while sending contact message' });
  }
};

// @desc    Delete contact message
// @route   DELETE /api/messages/:id
// @access  Private
const deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;
    let deleted = false;

    if (getDBMode()) {
      deleted = mockStore.deleteMessage(id);
    } else {
      const messageObj = await Message.findById(id);
      if (messageObj) {
        await Message.deleteOne({ _id: id });
        deleted = true;
      }
    }

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }

    return res.status(200).json({ success: true, message: 'Message deleted successfully from inbox' });
  } catch (error) {
    console.error('Error deleting message:', error);
    return res.status(500).json({ success: false, message: 'Server error while deleting message' });
  }
};

module.exports = {
  getMessages,
  createMessage,
  deleteMessage
};
