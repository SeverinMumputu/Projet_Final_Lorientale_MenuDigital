// db.js
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "8748Mkrs",
  database: "restaurant_lorientale"
});

db.connect((err) => {
  if (err) {
    console.error("❌ Impossible de se connecter à MySQL :", err);
    process.exit(1);
  }
  console.log("✅ Connecté à MySQL !");
});

module.exports = db;
