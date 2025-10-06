// db.js
const mysql = require("mysql2");

// __define-ocg__ create MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Souherdya@123",
  database: "automobile",
  port: 3306,
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL database!");
  }
});

module.exports = db;
