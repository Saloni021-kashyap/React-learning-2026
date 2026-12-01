
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [3, "Name must be at least 3 characters"]
    },

    email: {
        type: String,
        required: [true, "Email is required"],
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"]
    },

    age: {
        type: Number,
        required: true,
        min: [18, "Age must be at least 18"],
        max: [30, "Age cannot be more than 30"]
    },

    course: {
        type: String,
        enum: ["Java", "Python", "MERN"],
        required: true
    }

}, { timestamps: true });

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
