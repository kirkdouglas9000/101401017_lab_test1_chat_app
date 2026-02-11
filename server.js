const express = require('express');
const http = require('http');
const socketio = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');

const User = require('./models/User');
const GroupMessage = require('./models/GroupMessage');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('public')); 




mongoose.connect('mongodb://127.0.0.1:27017/chat-app')
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));




app.post('/signup', async (req, res) => {
  try {
    const { username, firstname, lastname, password } = req.body;

    
    const exists = await User.findOne({ username });
    if (exists) return res.status(400).json({ message: "Username already exists" });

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


app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "Invalid username or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid username or password" });

    res.json({ message: "Login successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


const server = http.createServer(app);
const io = socketio(server, {
  cors: { origin: "*" }
});

io.on('connection', (socket) => {
  console.log("User connected:", socket.id);

  
  socket.on("join_room", (data) => {
    socket.join(data.room);
    console.log(`${data.username} joined ${data.room}`);
  });

  
  socket.on("send_message", async (data) => {
    const msg = new GroupMessage(data);
    await msg.save();

    io.to(data.room).emit("receive_message", data);
  });

  socket.on("typing", (data) => {
    socket.broadcast.to(data.room).emit("typing", data);
  });

});


server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});


const authRoutes = require('./routes/auth');
const chatRoutes = require('./routes/chat');

app.use('/', authRoutes);
app.use('/chat', chatRoutes);
