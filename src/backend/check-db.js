require('dotenv').config();

const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 3306,
    ssl: false,
    allowPublicKeyRetrieval: true
});

connection.connect((err) => {
    if (err) {
        console.log('MYSQL ERROR:', err.message);
        return;
    }

    console.log('MYSQL CONNECTION SUCCESSFUL!');

    connection.query('SELECT 1', (error, results) => {
        if (error) {
            console.log('QUERY ERROR:', error.message);
        } else {
            console.log('QUERY SUCCESSFUL:', results);
        }

        connection.end();
    });
});