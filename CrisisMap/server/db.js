const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "ch@shmish2006",
  database: "crisismap"
});

db.connect(err => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
    console.error("Make sure MySQL is running and the 'crisismap' database exists.");
    console.error("Run the database.sql file in MySQL Workbench to set up the database.");
    process.exit(1); // Exit with clear error instead of unhandled throw
  }
  console.log("✅ Database Connected successfully!");
});

module.exports = db;