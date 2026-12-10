const express = require('express');
const router = express.Router();

const db = require('../db');

// POST - Register a new student
router.post('/', (req, res) => {
    const { name, email, phone, course } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: 'Name and email are required'
        });
    }

    const sql = `
        INSERT INTO students (name, email, phone, course)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, email, phone || null, course || null], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Failed to register student',
                error: err.message
            });
        }

        res.status(201).json({
            message: 'Student registered successfully!',
            studentId: result.insertId
        });
    });
});

// GET - Retrieve all students
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM students ORDER BY id DESC';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Failed to retrieve students',
                error: err.message
            });
        }

        res.json({
            message: 'Students retrieved successfully!',
            students: results
        });
    });
});

// GET - Retrieve one student by ID
router.get('/:id', (req, res) => {
    const sql = 'SELECT * FROM students WHERE id = ?';

    db.query(sql, [req.params.id], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Failed to retrieve student',
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json(results[0]);
    });
});

// PUT - Update student
router.put('/:id', (req, res) => {
    const { name, email, phone, course } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: 'Name and email are required'
        });
    }

    const sql = `
        UPDATE students
        SET name = ?, email = ?, phone = ?, course = ?
        WHERE id = ?
    `;

    db.query(sql, [name, email, phone || null, course || null, req.params.id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Failed to update student',
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Student updated successfully!'
        });
    });
});

// DELETE - Delete student
router.delete('/:id', (req, res) => {
    const sql = 'DELETE FROM students WHERE id = ?';

    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Failed to delete student',
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Student deleted successfully!'
        });
    });
});

module.exports = router;