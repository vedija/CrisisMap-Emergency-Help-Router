const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "ch@shmish2006",
  multipleStatements: true // VERY IMPORTANT FOR RUNNING A SCRIPT
});

connection.connect((err) => {
  if (err) throw err;
  console.log("Connected to MySQL server.");
  
  const sqlString = fs.readFileSync(path.join(__dirname, "database.sql"), "utf8");
  
  connection.query(sqlString, (err, results) => {
    if (err) {
        console.error("SQL Error: ", err.message);
        connection.end();
        return;
    }
    console.log("Database initialized successfully!");
    connection.end();
  });
});
