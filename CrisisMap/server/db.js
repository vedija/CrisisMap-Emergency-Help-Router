const mysql = require("mysql2");

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "ch@shmish2006",
//   database: "crisismap"
// });
const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "ch@shmish2006",
  database: process.env.DB_NAME || "crisismap"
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