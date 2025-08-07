import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let connection: mysql.Connection | null = null;

export const connectDB = async () => {
  try {
    const pool = mysql.createPool(dbConfig);
    const conn = await pool.getConnection();
    console.log(`MySQL Connected: ${conn.threadId}`);
    conn.release(); // release connection back to the pool
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error: ${error.message}`);
    } else {
      console.error('An unknown error occurred during DB connection.');
    }
    process.exit(1);
  }
};

// Export the pool to be used in controllers
export const pool = mysql.createPool(dbConfig);
