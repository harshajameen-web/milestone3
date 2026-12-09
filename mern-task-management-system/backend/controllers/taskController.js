const Task = require('../models/taskModel');
const { STATUSES, PRIORITIES, CATEGORIES } = require('../models/taskModel');

const ALLOWED_FIELDS = ['title', 'description', 'status', 'priority', 'dueDate', 'category'];

// Pick only allowed fields from the request body
const pickFields = (body) =>
  ALLOWED_FIELDS.reduce((acc, key) => {
    if (body[key] !== undefined) acc[key] = body[key];
    return acc;
  }, {});

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// @desc   Create a new task
// @route  POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const task = await Task.create(pickFields(req.body));
    res.status(201).json({ success: true, message: 'Task created successfully', data: task });
  } catch (error) {
    next(error);
  }
};

// @desc   Get all tasks (filter, search, sort, paginate)
// @route  GET /api/tasks?status=&priority=&category=&search=&sort=&overdue=&page=&limit=
const getTasks = async (req, res, next) => {
  try {
    const { status, priority, category, search, sort, overdue } = req.query;
    const filter = {};

    if (status) {
      if (!STATUSES.includes(status)) {
        return res.status(400).json({ success: false, message: `Invalid status. Use: ${STATUSES.join(', ')}` });
      }
      filter.status = status;
    }
    if (priority) {
      if (!PRIORITIES.includes(priority)) {
        return res.status(400).json({ success: false, message: `Invalid priority. Use: ${PRIORITIES.join(', ')}` });
      }
      filter.priority = priority;
    }
    if (category) {
      if (!CATEGORIES.includes(category)) {
        return res.status(400).json({ success: false, message: `Invalid category. Use: ${CATEGORIES.join(', ')}` });
      }
      filter.category = category;
    }
    if (search) {
      filter.title = { $regex: escapeRegex(String(search)), $options: 'i' };
    }
    // Bonus: overdue tasks (past due date and not completed)
    if (overdue === 'true') {
      filter.dueDate = { $lt: new Date() };
      if (!filter.status) filter.status = { $ne: 'Completed' };
    }

    const sortOptions = {
      latest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      dueDate: { dueDate: 1 },
      '-dueDate': { dueDate: -1 },
    };
    if (sort && !sortOptions[sort]) {
      return res.status(400).json({
        success: false,
        message: `Invalid sort. Use: ${Object.keys(sortOptions).join(', ')}`,
      });
    }
    const sortBy = sortOptions[sort] || { createdAt: -1 };

    // Bonus: pagination
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
    const skip = (page - 1) * limit;

    const [tasks, total] = await Promise.all([
      Task.find(filter).sort(sortBy).skip(skip).limit(limit),
      Task.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: tasks.length ? 'Tasks retrieved successfully' : 'No tasks found',
      count: tasks.length,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Task summary counts
// @route  GET /api/tasks/stats
const getTaskStats = async (req, res, next) => {
  try {
    const [total, pending, inProgress, completed] = await Promise.all([
      Task.countDocuments(),
      Task.countDocuments({ status: 'Pending' }),
      Task.countDocuments({ status: 'In Progress' }),
      Task.countDocuments({ status: 'Completed' }),
    ]);

    res.status(200).json({
      success: true,
      message: 'Task summary retrieved successfully',
      data: { total, pending, inProgress, completed },
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Get single task
// @route  GET /api/tasks/:id
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.status(200).json({ success: true, message: 'Task retrieved successfully', data: task });
  } catch (error) {
    next(error);
  }
};

// @desc   Update task
// @route  PATCH /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, pickFields(req.body), {
      new: true,
      runValidators: true,
    });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.status(200).json({ success: true, message: 'Task updated successfully', data: task });
  } catch (error) {
    next(error);
  }
};

// @desc   Delete task
// @route  DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.status(200).json({ success: true, message: 'Task deleted successfully', data: task });
  } catch (error) {
    next(error);
  }
};

module.exports = { createTask, getTasks, getTaskStats, getTaskById, updateTask, deleteTask };
