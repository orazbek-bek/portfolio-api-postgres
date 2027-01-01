// middleware/validateProfile.js — checks the body before POST and PUT
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Required fields and their maximum length in the table
const REQUIRED_FIELDS = { name: 100, email: 150, professional_title: 100 };

function validateProfile(req, res, next) {
  const body = req.body || {};
  const errors = [];
  const clean = {};

  for (const [field, maxLength] of Object.entries(REQUIRED_FIELDS)) {
    const value = typeof body[field] === 'string' ? body[field].trim() : '';
    if (value === '') {
      errors.push(`${field} is required and must be a non-empty string`);
    } else if (value.length > maxLength) {
      errors.push(`${field} must be at most ${maxLength} characters`);
    }
    clean[field] = value;
  }

  if (clean.email !== '' && !EMAIL_REGEX.test(clean.email)) {
    errors.push('email must be a valid email address');
  }

  // bio is optional: if it is not sent, NULL is saved
  clean.bio = body.bio ?? null;
  if (clean.bio !== null && typeof clean.bio !== 'string') {
    errors.push('bio must be a string');
  }

  if (errors.length > 0) {
    const err = new Error('Validation failed');
    err.status = 400;
    err.details = errors;
    return next(err); // send to the centralized error handler
  }

  req.body = clean; // only the allowed fields, trimmed
  next(); // data is valid → go to the controller
}

module.exports = validateProfile;
