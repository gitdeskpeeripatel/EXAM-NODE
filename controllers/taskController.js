const Task = require("../models/taskModel");

// Show all tasks for the logged-in user
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id });
    res.render("taskList", { tasks, user: req.user });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching tasks");
  }
};

// Show form to create a new task
exports.createTaskForm = (req, res) => {
  res.render("taskForm", { user: req.user });
};

// Handle new task creation
exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    await Task.create({ title, description, user: req.user._id });
    res.redirect("/tasks");
  } catch (err) {
    console.error(err);
    res.status(400).send("Error creating task");
  }
};

// Delete a task
exports.deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.redirect("/tasks");
  } catch (err) {
    console.error(err);
    res.status(400).send("Error deleting task");
  }
};
