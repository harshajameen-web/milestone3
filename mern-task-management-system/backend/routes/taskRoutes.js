const express = require('express');
const router = express.Router();

const {
  createTask,
  getTasks,
  getTaskStats,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { validateObjectId, validateTaskBody } = require('../middleware/validateMiddleware');

router.route('/').post(validateTaskBody(false), createTask).get(getTasks);

// NOTE: /stats must be defined BEFORE /:id, otherwise "stats" is treated as an id
router.get('/stats', getTaskStats);

router
  .route('/:id')
  .get(validateObjectId, getTaskById)
  .patch(validateObjectId, validateTaskBody(true), updateTask)
  .delete(validateObjectId, deleteTask);

module.exports = router;
