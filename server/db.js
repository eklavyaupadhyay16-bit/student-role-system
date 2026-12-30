import 'dotenv/config';
import mysql from 'mysql2/promise';

// A pool reuses connections instead of opening one per request
export default mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'student_roles',
});
