const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "meghz@123",
    database: "hackmatch"
});

db.connect((err) => {
    if (err) {
        console.log("❌ DB Error:", err.message);
    } else {
        console.log("✅ MySQL Connected");
    }
});

// Home Route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "HackMatch Backend Running"
    });
});

// ======================
// REGISTER USER
// ======================
app.post("/register", (req, res) => {

    const {
        name,
        email,
        password,
        phone,
        linkedin,
        bio,
        role,
        skills,
        looking_for,
        startupIdea
    } = req.body;

    const checkSql = "SELECT id FROM user WHERE email = ?";

    db.query(checkSql, [email], (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        if (result.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }

        const insertSql = `
            INSERT INTO user
            (
                name,
                email,
                password,
                phone,
                linkedin,
                bio,
                role,
                skills,
                looking_for,
                startupIdea
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(
            insertSql,
            [
                name,
                email,
                password,
                phone,
                linkedin,
                bio,
                role,
                Array.isArray(skills)
                    ? skills.join(",")
                    : skills,
                looking_for,
                startupIdea
            ],
            (err, result) => {

                if (err) {
                    console.log("❌ Insert Error:", err.message);

                    return res.status(500).json({
                        success: false,
                        error: err.message
                    });
                }

                res.json({
                    success: true,
                    message: "User Registered Successfully"
                });
            }
        );
    });
});

// ======================
// LOGIN USER
// ======================
app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM user WHERE email = ?";

    db.query(sql, [email], (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (result[0].password !== password) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });
        }

        res.json({
            success: true,
            message: "Login Successful",
            user: result[0]
        });

    });
});

// ======================
// GET ALL USERS
// ======================
app.get("/users", (req, res) => {

    db.query(
        "SELECT * FROM user",
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            res.json({
                success: true,
                users: result
            });
        }
    );

});

// ======================
// START SERVER
// ======================
app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});