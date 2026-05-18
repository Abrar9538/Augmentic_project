const mongoose = require("mongoose");

const STATUSES = ["Pending", "In Progress", "Completed"];

const calculatePriorityScore = (task) => {
  if (task.status === "Completed") return 0;

  const now = new Date();
  const deadline = new Date(task.deadline);
  const msPerHour = 1000 * 60 * 60;
  const hoursRemaining = (deadline.getTime() - now.getTime()) / msPerHour;

  if (hoursRemaining < 0) return 100;
  if (hoursRemaining <= 24) return 90;
  if (hoursRemaining <= 72) return 70;
  if (hoursRemaining <= 168) return 50;
  return 25;
};

const taskSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [120, "Title cannot exceed 120 characters"]
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [1200, "Description cannot exceed 1200 characters"]
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      maxlength: [60, "Category cannot exceed 60 characters"]
    },
    status: {
      type: String,
      enum: STATUSES,
      default: "Pending"
    },
    deadline: {
      type: Date,
      required: [true, "Deadline is required"]
    },
    priorityScore: {
      type: Number,
      default: 25,
      min: 0,
      max: 100
    },
    completedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

taskSchema.pre("save", function setPriority(next) {
  this.priorityScore = calculatePriorityScore(this);

  if (this.isModified("status")) {
    this.completedAt = this.status === "Completed" ? new Date() : null;
  }

  next();
});

taskSchema.methods.refreshPriority = function refreshPriority() {
  this.priorityScore = calculatePriorityScore(this);
  return this.priorityScore;
};

taskSchema.statics.sortByPriority = function sortByPriority(tasks) {
  return tasks
    .map((task) => {
      task.priorityScore = calculatePriorityScore(task);
      return task;
    })
    .sort((a, b) => {
      if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });
};

taskSchema.statics.calculatePriorityScore = calculatePriorityScore;
taskSchema.statics.STATUSES = STATUSES;

module.exports = mongoose.model("Task", taskSchema);
