const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static('public'));

// Database Connection
const conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1234", // Yahan apna MySQL password check kar lein
    database: "test"
});

conn.connect((err) => {
    if (err) throw err;
    console.log("Connected to MySQL Database");
});

// Registration Page (Root)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'registration.html'));
});

// Register User
app.post('/register', (req, res) => {
    const { firstName, surname, email, password } = req.body;
    const sql = "INSERT INTO users (first_name, surname, email, password) VALUES (?, ?, ?, ?)";
    conn.query(sql, [firstName, surname, email, password], (err, result) => {
        if (err) throw err;
        res.sendFile(path.join(__dirname, 'success.html'));
    });
});

// Login Page Route
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

// Login Authentication (Task 1)
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
    conn.query(sql, [email, password], (err, result) => {
        if (err) throw err;
        if (result.length > 0) {
            res.sendFile(path.join(__dirname, 'dashboard.html'));
        } else {
            res.send('<h2>Invalid Email or Password</h2><a href="/login">Try Again</a>');
        }
    });
});

// Server Start
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});