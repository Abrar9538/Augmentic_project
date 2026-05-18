export const calculatePriorityScore = (task) => {
  if (task.status === "Completed") return 0;

  const now = new Date();
  const deadline = new Date(task.deadline);
  const hoursRemaining = (deadline.getTime() - now.getTime()) / (1000 * 60 * 60);

  if (hoursRemaining < 0) return 100;
  if (hoursRemaining <= 24) return 90;
  if (hoursRemaining <= 72) return 70;
  if (hoursRemaining <= 168) return 50;
  return 25;
};

export const sortByPriority = (tasks) =>
  [...tasks]
    .map((task) => ({ ...task, priorityScore: calculatePriorityScore(task) }))
    .sort((a, b) => {
      if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });

export const isOverdue = (task) => task.status !== "Completed" && new Date(task.deadline) < new Date();

export const isHighPriority = (task) => calculatePriorityScore(task) >= 90;
