const express = require('express');
const router = express.Router();

const GroupMessage = require('../models/GroupMessage');
const PrivateMessage = require('../models/PrivateMessage');




router.get('/room/:name', async (req, res) => {
  try {
    const room = req.params.name;

    const messages = await GroupMessage.find({ room }).sort({ date_sent: 1 });

    res.json({ messages });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});




router.get('/private', async (req, res) => {
  try {
    const { from, to } = req.query;

    const messages = await PrivateMessage.find({
      $or: [
        { from_user: from, to_user: to },
        { from_user: to, to_user: from }
      ]
    }).sort({ date_sent: 1 });

    res.json({ messages });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
