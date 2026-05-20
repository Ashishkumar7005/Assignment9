const express = require('express');

const router = express.Router();

const studentController = require('../controllers/studentController');

// Read
router.get('/', studentController.getAllStudents);

// Create
router.get('/add', studentController.showAddForm);

router.post('/add', studentController.addStudent);

// Update
router.get('/edit/:id', studentController.showEditForm);

router.put('/edit/:id', studentController.updateStudent);

// Delete
router.delete('/delete/:id', studentController.deleteStudent);

module.exports = router;