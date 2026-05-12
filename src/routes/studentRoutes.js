const express = require('express');
const router = express.Router();

const studentController = require('../controllers/studentController');

// Create a new student
router.post('/students', studentController.createStudent);

// Get all students
router.get('/students', studentController.getAllStudents);

// Get a student by ID
router.get('/students/:id', studentController.getById);

// Update a student
router.put('/students/:id', studentController.updateStudent);

// Delete a student

router.delete('/students/:id', studentController.deleteStudent);

module.exports = router;