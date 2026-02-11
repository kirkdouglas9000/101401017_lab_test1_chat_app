const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');

const User = require('../models/User');




router.post('/signup', async (req, res) => {
  try {
    const { username, firstname, lastname, password } = req.body;

    const exists = await User.findOne({ username });
    if (exists)
      return res.status(400).json({ message: "Username already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      firstname,
      lastname,
      password: hashed
    });

    await newUser.save();
    res.json({ message: "Signup successful!" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});




router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user)
      return res.status(400).json({ message: "Invalid username or password" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ message: "Invalid username or password" });

    res.json({ message: "Login successful" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
