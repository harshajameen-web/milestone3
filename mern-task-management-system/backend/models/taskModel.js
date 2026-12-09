const mongoose = require('mongoose');

const STATUSES = ['Pending', 'In Progress', 'Completed'];
const PRIORITIES = ['Low', 'Medium', 'High'];
const CATEGORIES = ['Personal', 'Work', 'Study', 'Other'];

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [1, 'Title cannot be empty'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: 'Status must be Pending, In Progress or Completed' },
      default: 'Pending',
    },
    priority: {
      type: String,
      enum: { values: PRIORITIES, message: 'Priority must be Low, Medium or High' },
      default: 'Medium',
    },
    dueDate: {
      type: Date,
      default: null,
    },
    // Bonus: task categories
    category: {
      type: String,
      enum: { values: CATEGORIES, message: 'Category must be Personal, Work, Study or Other' },
      default: 'Other',
    },
  },
  { timestamps: true } // createdAt + updatedAt
);

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
module.exports.STATUSES = STATUSES;
module.exports.PRIORITIES = PRIORITIES;
module.exports.CATEGORIES = CATEGORIES;
