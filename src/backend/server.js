const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./db');
const studentRoutes = require('./routes/students');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.json({
        message: 'Student Management API is running successfully!'
    });
});

// Test database route
app.get('/api/test-db', (req, res) => {
    console.log('TEST DB ROUTE HIT');

    db.query('SELECT 1', (err) => {
        if (err) {
            console.log('DB ERROR:', err.message);

            return res.status(500).json({
                message: 'Database connection failed',
                error: err.message
            });
        }

        console.log('DB QUERY SUCCESS');

        res.json({
            message: 'Database connected successfully!'
        });
    });
});

// Student routes
app.use('/api/students', studentRoutes);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});