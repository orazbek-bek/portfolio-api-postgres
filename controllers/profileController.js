// controllers/profileController.js — reads the request, calls the model, sends the response
// Express 5 passes errors from async functions to the error handler automatically
const Profile = require('../models/profileModel');

// Helper: creates an error with an HTTP status for the error handler
function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

// Helper: converts :id to a number, throws 400 if it is not a positive integer
function parseId(value) {
  if (!/^[1-9]\d*$/.test(value)) {
    throw httpError(400, 'Profile ID must be a positive integer');
  }
  return Number(value);
}

// GET /api/profiles and GET /api/profiles?title=developer
async function getAllProfiles(req, res) {
  const profiles = await Profile.findAll(req.query.title);
  res.status(200).json(profiles);
}

// GET /api/profiles/:id
async function getProfileById(req, res) {
  const id = parseId(req.params.id);
  const profile = await Profile.findById(id);
  if (!profile) throw httpError(404, `Profile with ID ${id} not found`);

  res.status(200).json(profile);
}

// POST /api/profiles
async function createProfile(req, res) {
  const profile = await Profile.create(req.body);
  res.status(201).json(profile);
}

// PUT /api/profiles/:id
async function updateProfile(req, res) {
  const id = parseId(req.params.id);
  const profile = await Profile.update(id, req.body);
  if (!profile) throw httpError(404, `Profile with ID ${id} not found`);

  res.status(200).json(profile);
}

// DELETE /api/profiles/:id
async function deleteProfile(req, res) {
  const id = parseId(req.params.id);
  const deleted = await Profile.remove(id);
  if (!deleted) throw httpError(404, `Profile with ID ${id} not found`);

  res.status(204).end(); // success, no body
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
};
