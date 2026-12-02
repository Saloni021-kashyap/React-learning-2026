
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Employee = require('./models/employee.js');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/employeedb")
.then(() => {
    console.log("Connected to MongoDB");

    app.listen(3000, () => {
        console.log("Server is running on port 3000");
    });
})
.catch((error) => {
    console.log("MongoDB connection failed:", error.message);
});


// POST API - Add Employee
app.post('/employees', async (req, res) => {
    try {
        const employee = await Employee.create(req.body);

        res.status(201).json({
            message: "Employee added successfully",
            data: employee
        });

    } catch (error) {
        res.status(400).json({
            message: "Validation failed",
            error: error.message
        });
    }
});


// DELETE API - Delete Employee
app.delete('/employees/:id', async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json({
            message: "Employee deleted successfully",
            data: employee
        });

    } catch (error) {
        res.status(400).json({
            message: "Delete failed",
            error: error.message
        });
    }
});


// GET API - Get All Employees
app.get('/employees', async (req, res) => {
    try {
        const employees = await Employee.find();

        res.status(200).json(employees);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
