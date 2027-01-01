// app.js — entry point: middleware, routes, error handling, startup
const express = require('express');
const { checkConnection } = require('./config/db');
const logger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
const PORT = 3000;

app.use(logger);
app.use(express.json());

app.use('/api/profiles', profileRoutes);

app.use(notFound);
app.use(errorHandler);

// Check the database first, start Express only if it is portfolio_db
async function start() {
  try {
    const db = await checkConnection();
    console.log(`Connected to database: ${db}`);
  } catch (err) {
    // Only the error code: the full message could contain the username
    const reason = err.code || 'wrong settings or wrong database';
    console.error(`Database connection failed (${reason}). Check .env and PostgreSQL.`);
    process.exit(1);
  }

  app.listen(PORT, (err) => {
    if (err) {
      console.error(`Could not start on port ${PORT} (${err.code})`);
      process.exit(1);
    }
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

start();
