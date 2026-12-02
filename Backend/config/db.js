const mysql = require("mysql2");

const useSSL =
  process.env.DB_SSL === "true" ||
  (process.env.DB_HOST || "").includes("tidbcloud.com");

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT || 3306),

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,

  ssl: useSSL ? { minVersion: "TLSv1.2", rejectUnauthorized: true } : undefined,
});

// Test database connection
db.getConnection((err, connection) => {
  if (err) {
    console.log("Database Connection Failed:", err.message);
    return;
  }

  console.log("MySQL Connected Successfully!");
  connection.release();
});

module.exports = db;
