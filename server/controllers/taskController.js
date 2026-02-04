const Task = require("../models/Task");

const getTasks = async (req, res) => {
  
  const tasks = await Task.find({ userId: req.user.id })
    .sort({ createdAt: -1 });
  res.json(tasks);
};

const createTask = async (req, res) => {
  const { title } = req.body || {};
  if (!title) {
    return res.status(400).json({ message: "title required" });
  }

  const task = await Task.create({
    userId: req.user.id,
    title,
  });

  res.status(201).json(task);
};

const updateTask = async (req, res) => {
  const { id } = req.params;
  const updates = req.body || {};

  const task = await Task.findOneAndUpdate(
    { _id: id, userId: req.user.id },
    updates,
    { new: true }
  );

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
};

const deleteTask = async (req, res) => {
  const { id } = req.params;

  const deleted = await Task.findOneAndDelete({
    _id: id,
    userId: req.user.id,
  });

  if (!deleted) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json({ message: "Deleted" });
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
