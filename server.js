const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// Initialize io AFTER server is created
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "DELETE"], 
    credentials: true
  }
});

// Now require donorRoutes passing io
const donorRoutes = require('./routes/donorRoutes')(io);

const authRoutes = require('./routes/auth');
const hospitalRoutes = require('./routes/hospitalRoutes');

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/donors', donorRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/hospitals', hospitalRoutes);

// Socket.IO logic
io.on('connection', (socket) => {
  console.log('A user connected');

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// MongoDB connect
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/healthconnect', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

const port = process.env.PORT || 5000;

// Start server
server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
