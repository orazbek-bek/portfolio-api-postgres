// middleware/errorHandler.js — centralized error handling

// PostgreSQL error codes that are the client's mistake, not a server failure
const PG_ERRORS = {
  23505: { status: 409, message: 'A profile with this email already exists' },
  22003: { status: 404, message: 'Profile not found' }, // ID is larger than SERIAL allows
};

// 404 — runs only if no route matched
function notFound(req, res, next) {
  const err = new Error(`Route ${req.method} ${req.originalUrl} not found`);
  err.status = 404;
  next(err);
}

// Express recognizes an error handler by its 4 arguments
function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ status: 400, message: 'Malformed JSON in request body' });
  }

  if (PG_ERRORS[err.code]) {
    const { status, message } = PG_ERRORS[err.code];
    return res.status(status).json({ status, message });
  }

  const status = err.status || 500;
  if (status >= 500) {
    // Details stay in the terminal, the client gets a generic message
    console.error(err.stack);
    return res.status(500).json({ status: 500, message: 'Internal Server Error' });
  }

  res.status(status).json({
    status,
    message: err.message,
    ...(err.details && { errors: err.details }),
  });
}

module.exports = { notFound, errorHandler };
