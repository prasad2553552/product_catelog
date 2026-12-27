const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'product_catalog',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

async function initDB() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
  });

  const dbName = process.env.DB_NAME || 'product_catalog';

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${dbName}\``
  );

  await connection.end();

  // Create products table
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      category VARCHAR(100) DEFAULT 'General',
      description TEXT NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      image VARCHAR(2048) DEFAULT '',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  // Check category column
  const [columns] = await pool.query(
    "SHOW COLUMNS FROM products LIKE 'category'"
  );

  // Add category if missing
  if (columns.length === 0) {
    await pool.query(`
      ALTER TABLE products
      ADD COLUMN category VARCHAR(100) DEFAULT 'General'
      AFTER name
    `);

    console.log('Category column added successfully');
  }

  console.log('Database initialized successfully');
}

module.exports = { pool, initDB };