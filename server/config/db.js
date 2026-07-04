const { Pool } = require("pg");
require("dotenv").config();

// Create a pool connection using PG library
const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_DATABASE || "food_delivery",
  password: process.env.DB_PASSWORD || "postgres",
  port: parseInt(process.env.DB_PORT || "5432"),
});

// Test connection logs
pool.on("connect", () => {
  console.log("PostgreSQL pool connected successfully");
});

pool.on("error", (err) => {
  console.error("Unexpected database error:", err);
});

module.exports = pool;
