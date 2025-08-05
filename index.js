const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb+srv://arun:arundb2050@cluster0.ynk007h.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error(err));

// Register user routes
app.use('/users', userRoutes);

// Start server
app.listen(3000, () => console.log('Server running on port 3000'));
