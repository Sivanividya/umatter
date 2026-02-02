// controllers/authController.js
import { db } from "../db.js";
import bcrypt from "bcryptjs";

// Register User
export const registerUser = (req, res) => {
  const { name, age, gender, contact, email, userId, password } = req.body;

  // Check if userId already exists
  db.query(
    "SELECT * FROM users WHERE userId = ?",
    [userId],
    (err, results) => {
      if (err) return res.status(500).json(err);
      if (results.length > 0)
        return res.status(400).json({ message: "UserID already exists!" });

      // Hash password
      const hashedPassword = bcrypt.hashSync(password, 8);

      // Insert user
      db.query(
        "INSERT INTO users (name, age, gender, contact, email, userId, password) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [name, age, gender, contact, email, userId, hashedPassword],
        (err, result) => {
          if (err) return res.status(500).json(err);
          res.status(201).json({ message: "User registered successfully!" });
        }
      );
    }
  );
};

// Login User
export const loginUser = (req, res) => {
  const { userId, password } = req.body;

  db.query("SELECT * FROM users WHERE userId = ?", [userId], (err, results) => {
    if (err) return res.status(500).json(err);
    if (results.length === 0)
      return res.status(404).json({ message: "User not found!" });

    const user = results[0];
    const passwordIsValid = bcrypt.compareSync(password, user.password);

    if (!passwordIsValid)
      return res.status(401).json({ message: "Invalid password!" });

    res.status(200).json({ message: "Login successful!", user });
  });
};
