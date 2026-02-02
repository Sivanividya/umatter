import mysql from "mysql2/promise";

const db = await mysql.createPool({
  host: "localhost",
  user: "umatter_user",
  password: "password123",
  database: "umatter_db",
});

try {
  const [rows] = await db.query("SELECT 1+1 AS test");
  console.log(rows);
} catch (err) {
  console.error("DB Error:", err);
}
