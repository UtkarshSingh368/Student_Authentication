const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const auth = require('../middleware/auth');
const router = express.Router();

// 1. REGISTER STUDENT
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, course } = req.body;
        
        // Check if user exists
        let student = await Student.findOne({ email });
        if (student) return res.status(400).json({ msg: "Email already registered" });

        // Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        student = new Student({ name, email, password: hashedPassword, course });
        await student.save();
        
        res.status(201).json({ msg: "Registration successful" });
    } catch (err) {
        res.status(500).send("Server error");
    }
});

// 2. LOGIN STUDENT
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const student = await Student.findOne({ email });
        if (!student) return res.status(400).json({ msg: "Invalid Credentials" });

        const isMatch = await bcrypt.compare(password, student.password);
        if (!isMatch) return res.status(400).json({ msg: "Invalid Credentials" });

        // Generate Token
        const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, student: { name: student.name, email: student.email, course: student.course } });
    } catch (err) {
        res.status(500).send("Server error");
    }
});

// 3. UPDATE COURSE (Protected)
router.put('/update-course', auth, async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(req.student.id, { course: req.body.course }, { new: true });
        res.json({ msg: "Course updated successfully", student });
    } catch (err) {
        res.status(500).send("Server error");
    }
});

module.exports = router;