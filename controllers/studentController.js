const Student = require('../models/Student');

// @desc    Show all students
// @route   GET /
exports.getAllStudents = async (req, res) => {
    try {
        // Fetch all students from DB, sorted by newest first
        const students = await Student.find().sort({ createdAt: -1 });
        res.render('index', { students, title: 'All Students' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// @desc    Show add student form
// @route   GET /add
exports.getAddForm = (req, res) => {
    res.render('add', { title: 'Add Student' });
};

// @desc    Create a new student
// @route   POST /add
exports.createStudent = async (req, res) => {
    try {
        const { name, age, grade, email } = req.body;
        await Student.create({ name, age, grade, email });
        res.redirect('/');
    } catch (err) {
        res.status(500).send('Error adding student: ' + err.message);
    }
};

// @desc    Show edit form for a student
// @route   GET /edit/:id
exports.getEditForm = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).send('Student not found');
        res.render('edit', { student, title: 'Edit Student' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// @desc    Update a student
// @route   POST /edit/:id
exports.updateStudent = async (req, res) => {
    try {
        const { name, age, grade, email } = req.body;
        await Student.findByIdAndUpdate(req.params.id, { name, age, grade, email });
        res.redirect('/');
    } catch (err) {
        res.status(500).send('Error updating student: ' + err.message);
    }
};

// @desc    Delete a student
// @route   POST /delete/:id
exports.deleteStudent = async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (err) {
        res.status(500).send('Error deleting student: ' + err.message);
    }
};
