const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Student = require('./models/Student');
const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/studentdb2")
.then(() => {
    console.log("Connected to MongoDB");

    app.listen(3000, () => {
        console.log("Server is running on port 3000");
    });
})
.catch((error) => {
    console.log("MongoDB connection failed:", error.message);
});

// POST API - Add Student
app.post('/students', async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json({
            message: "Student added successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({
            message: "Validation failed",
            error: error.message
        });
    }
});



app.post('/students', async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json({
            message: "Student added successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({
            message: "Validation failed",
            error: error.message
        });
    }
});




// DELETE API - Delete Student by ID
app.delete('/students/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        res.status(200).json({
            message: "Student deleted successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid student ID",
            error: error.message
        });
    }
});















































// GET API - Get All Students
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
























