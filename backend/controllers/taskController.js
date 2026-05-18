const Task = require("../models/Task");
const { emitToUser } = require("../sockets/socketManager");

const refreshAndSortTasks = async (userId) => {
  const tasks = await Task.find({ user: userId });
  await Promise.all(
    tasks.map((task) => {
      const previousScore = task.priorityScore;
      task.refreshPriority();
      return previousScore === task.priorityScore ? task : task.save();
    })
  );
  return Task.sortByPriority(tasks);
};

const emitTaskSnapshot = async (userId) => {
  const tasks = await refreshAndSortTasks(userId);
  emitToUser(userId, "tasks:sync", tasks);
};

const getTasks = async (req, res, next) => {
  try {
    const tasks = await refreshAndSortTasks(req.user._id);
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, category, status, deadline } = req.body;

    if (!title || !description || !category || !deadline) {
      return res.status(400).json({ message: "Title, description, category, and deadline are required" });
    }

    const task = await Task.create({
      user: req.user._id,
      title,
      description,
      category,
      status,
      deadline
    });

    await emitTaskSnapshot(req.user._id);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const allowedFields = ["title", "description", "category", "status", "deadline"];
    const updates = allowedFields.reduce((payload, field) => {
      if (req.body[field] !== undefined) payload[field] = req.body[field];
      return payload;
    }, {});

    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found" });

    Object.assign(task, updates);
    await task.save();

    await emitTaskSnapshot(req.user._id);
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

const updateTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!Task.STATUSES.includes(status)) {
      return res.status(400).json({ message: "Invalid task status" });
    }

    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found" });

    task.status = status;
    await task.save();

    await emitTaskSnapshot(req.user._id);
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found" });

    await emitTaskSnapshot(req.user._id);
    res.status(200).json({ id: req.params.id, message: "Task deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
  refreshAndSortTasks
};
