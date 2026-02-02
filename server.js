import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = await mysql.createPool({
  host: "localhost",
  user: "umatter_user",     // your MySQL user
  password: "password123",  // your MySQL password
  database: "umatter_db",
});

// Test DB connection
try {
  const [rows] = await db.query("SELECT 1+1 AS test");
  console.log("DB Connected:", rows);
} catch (err) {
  console.error("DB Connection Error:", err);
}

// ---- REGISTER ----
app.post("/api/register", async (req, res) => {
  const { name, age, gender, contact_number, email, username, password } = req.body;

  try {
    // Check if username exists
    const [existing] = await db.query("SELECT * FROM users WHERE username = ?", [username]);
    if (existing.length > 0) {
      return res.status(400).json({ message: "Username already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    await db.query(
      "INSERT INTO users (name, age, gender, contact_number, email, username, password) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, age, gender, contact_number, email, username, hashedPassword]
    );

    res.json({ message: "User registered successfully!" });
  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ message: "Something went wrong", error: err.message });
  }
});

// ---- LOGIN ----
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const [rows] = await db.query("SELECT * FROM users WHERE username = ?", [username]);

    if (rows.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = rows[0];

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    res.json({ message: "Login successful!", user: { id: user.id, username: user.username, name: user.name } });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ message: "Something went wrong", error: err.message });
  }
});

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
