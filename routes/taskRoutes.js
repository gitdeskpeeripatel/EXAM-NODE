const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
const { requireAuth } = require("../middleware/authMiddleware");

// Show task list
router.get("/", requireAuth, taskController.getTasks);

// Show form to add task
router.get("/new", requireAuth, taskController.createTaskForm);

// Handle task creation
router.post("/new", requireAuth, taskController.createTask);

// Delete task
router.get("/delete/:id", requireAuth, taskController.deleteTask);

module.exports = router;
