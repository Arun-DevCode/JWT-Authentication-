// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: String,
    // email: { type: String, unique: true, index: true }, // Indexed
    age: Number,
    city: String,
    phoneNumber: String // Indexing
});

// User Model
const User = mongoose.model('User', userSchema);
module.exports = User
