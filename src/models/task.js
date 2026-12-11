const mongoose = require('../db');

// Define the task schema
const task = new mongoose.Schema({
  title: { type: String, required: true },
  done: { type: Boolean, default: false }
});

// Create and export the Task model
const Task = mongoose.model('Task', task);

module.exports = Task;