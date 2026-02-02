import express from "express";
import mysql from "mysql2";
import bcrypt from "bcrypt";

const router = express.Router();

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "umatter_user",
  password: "password123",
  database: "umatter_db",
});

// Register
router.post("/register", async (req, res) => {
  const { name, age, gender, contact, email, username, password } = req.body;

  // Check if username exists
  db.query(
    "SELECT * FROM users WHERE username = ?",
    [username],
    async (err, results) => {
      if (err) return res.status(500).json({ error: err });
      if (results.length > 0)
        return res.status(400).json({ error: "Username already exists" });

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert user
      db.query(
        "INSERT INTO users (name, age, gender, contact, email, username, password) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [name, age, gender, contact, email, username, hashedPassword],
        (err, result) => {
          if (err) return res.status(500).json({ error: err });
          res.json({ message: "User registered successfully" });
        }
      );
    }
  );
});

// Login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username = ?",
    [username],
    async (err, results) => {
      if (err) return res.status(500).json({ error: err });
      if (results.length === 0)
        return res.status(400).json({ error: "User not found" });

      const user = results[0];
      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(400).json({ error: "Invalid password" });

      res.json({ message: "Login successful", user: { id: user.id, username: user.username } });
    }
  );
});

export default router;
