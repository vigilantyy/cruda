const express = require('express');
const router = express.Router();
const {
    getAllStudents,
    getAddForm,
    createStudent,
    getEditForm,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');

// Routes
router.get('/', getAllStudents);          // Home - list all students
router.get('/add', getAddForm);           // Show add form
router.post('/add', createStudent);       // Create student
router.get('/edit/:id', getEditForm);     // Show edit form
router.post('/edit/:id', updateStudent);  // Update student
router.post('/delete/:id', deleteStudent); // Delete student

module.exports = router;
