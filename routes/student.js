// routes/student.js
const express = require('express');
const router = express.Router();

let students = [
    { id: 1, firstname: 'John', lastname: 'Doe', course: 'BSIT', year_level: 2, section: 'A', gender: 'Male' },
    { id: 2, firstname: 'Jane', lastname: 'Smith', course: 'BSCS', year_level: 3, section: 'B', gender: 'Female' },
    { id: 3, firstname: 'Mary', lastname: 'Johnson', course: 'BSIS', year_level: 1, section: 'C', gender: 'Female' },
    { id: 4, firstname: 'James', lastname: 'Brown', course: 'BSIT', year_level: 2, section: 'A', gender: 'Male' },
    { id: 5, firstname: 'Emily', lastname: 'Davis', course: 'BSCS', year_level: 3, section: 'B', gender: 'Female' },
];

// API route to view all students
router.get('/', (req, res) => {
    res.json(students);
});

// API route to view student by ID
router.get('/:id', (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id));
    if (!student) return res.status(404).send('Student not found.');
    res.json(student);
});

module.exports = router;