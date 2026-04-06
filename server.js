const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 3000;

// Middleware to parse JSON and URL-encoded data
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());

// MySQL Database Connection (Update host, user, and password if needed)
const db = mysql.createConnection({
    host: 'localhost', // Ensure this matches the host your XAMPP MySQL server is using
    user: 'root', // Default user for XAMPP MySQL
    password: '', // Ensure this matches the password you've set in XAMPP (usually empty '' by default)
    database: 'jsc' // Ensure this database exists in your XAMPP MySQL
});

// Establish MySQL Connection
db.connect(err => {
    if (err) {
        console.error('Database connection failed:', err.stack);
        return;
    }
    console.log('Connected to MySQL database.');
});

// Endpoint to handle form submission
app.post('/submit', (req, res) => {
    const { name, email, phone, date, time, people, message } = req.body;

    // Validate form data
    if (!name || !email || !phone || !date || !time || !people) {
        res.status(400).send('All fields are required.');
        return;
    }

    // SQL Query to Insert Reservation Data
    const sql = 'INSERT INTO reservation (name, email, mobile, date, time, count, message) VALUES (?, ?, ?, ?, ?, ?, ?)';
    db.query(sql, [name, email, phone, date, time, people, message], (err, result) => {
        if (err) {
            console.error('Error saving reservation:', err);
            res.status(500).send('Error saving reservation.');
            return;
        }
        res.status(200).send('Reservation saved successfully.');
    });
});


// Start the server and listen for requests
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
