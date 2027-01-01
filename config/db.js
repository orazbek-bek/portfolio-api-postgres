// config/db.js — one shared PostgreSQL connection pool
require('dotenv').config({ quiet: true });
const { Pool } = require('pg');

const EXPECTED_DB = 'portfolio_db';

const pool = new Pool({
  host: process.env.PGHOST,
  port: process.env.PGPORT,
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  connectionTimeoutMillis: 5000,
});

// Without this listener, a lost idle connection would crash Node.js
pool.on('error', () => {
  console.error('Lost an idle PostgreSQL connection');
});

// Runs once before Express starts
async function checkConnection() {
  const result = await pool.query('SELECT current_database() AS db');
  const { db } = result.rows[0];
  if (db !== EXPECTED_DB) {
    throw new Error(`Connected to "${db}" instead of "${EXPECTED_DB}"`);
  }
  return db;
}

module.exports = { pool, checkConnection };
