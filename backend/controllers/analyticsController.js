const Task = require("../models/Task");

const getAnalytics = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user._id });
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

    const categoryDistribution = tasks.reduce((acc, task) => {
      acc[task.category] = (acc[task.category] || 0) + 1;
      return acc;
    }, {});

    const mostActiveCategory =
      Object.entries(categoryDistribution).sort((a, b) => b[1] - a[1])[0]?.[0] || "None";

    const analytics = {
      totalTasks: tasks.length,
      completedTasks: tasks.filter((task) => task.status === "Completed").length,
      pendingTasks: tasks.filter((task) => task.status === "Pending").length,
      inProgressTasks: tasks.filter((task) => task.status === "In Progress").length,
      tasksCompletedToday: tasks.filter(
        (task) => task.completedAt && task.completedAt >= todayStart && task.completedAt < todayEnd
      ).length,
      categoryDistribution,
      mostActiveCategory
    };

    res.status(200).json(analytics);
  } catch (error) {
    next(error);
  }
};

module.exports = { getAnalytics };
