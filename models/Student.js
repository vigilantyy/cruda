const mongoose = require('mongoose');

// Define the Student schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required']
    },
    age: {
        type: Number,
        required: [true, 'Age is required']
    },
    grade: {
        type: String,
        required: [true, 'Grade is required']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true
    }
}, {
    timestamps: true // Adds createdAt and updatedAt fields
});

// Create and export the model
module.exports = mongoose.model('Student', studentSchema);
