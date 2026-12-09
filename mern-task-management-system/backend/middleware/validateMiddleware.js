const mongoose = require('mongoose');
const { STATUSES, PRIORITIES, CATEGORIES } = require('../models/taskModel');

const fail = (res, message) => res.status(400).json({ success: false, message });

// Validate :id route parameter
const validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return fail(res, 'Invalid task ID format');
  }
  next();
};

// Validate request body for create (POST) and update (PATCH)
const validateTaskBody = (isUpdate = false) => (req, res, next) => {
  const body = req.body || {};
  const { title, description, status, priority, dueDate, category } = body;

  if (isUpdate && Object.keys(body).length === 0) {
    return fail(res, 'Request body cannot be empty');
  }

  if (!isUpdate && (typeof title !== 'string' || !title.trim())) {
    return fail(res, 'Title is required');
  }
  if (isUpdate && title !== undefined && (typeof title !== 'string' || !title.trim())) {
    return fail(res, 'Title cannot be empty');
  }
  if (description !== undefined && typeof description !== 'string') {
    return fail(res, 'Description must be a string');
  }
  if (status !== undefined && !STATUSES.includes(status)) {
    return fail(res, `Status must be one of: ${STATUSES.join(', ')}`);
  }
  if (priority !== undefined && !PRIORITIES.includes(priority)) {
    return fail(res, `Priority must be one of: ${PRIORITIES.join(', ')}`);
  }
  if (category !== undefined && !CATEGORIES.includes(category)) {
    return fail(res, `Category must be one of: ${CATEGORIES.join(', ')}`);
  }
  if (dueDate !== undefined && dueDate !== null && isNaN(new Date(dueDate).getTime())) {
    return fail(res, 'dueDate must be a valid date (e.g. 2026-12-10)');
  }

  next();
};

module.exports = { validateObjectId, validateTaskBody };
