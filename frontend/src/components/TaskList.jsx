import TaskCard from "./TaskCard.jsx";

const TaskList = ({ tasks, loading }) => {
  if (loading) {
    return <div className="rounded-md border border-slate-200 bg-white p-6 text-slate-600">Loading tasks...</div>;
  }

  if (!tasks.length) {
    return (
      <div className="rounded-md border border-dashed border-slate-300 bg-white p-8 text-center">
        <p className="font-semibold text-ink">No tasks yet</p>
        <p className="mt-1 text-sm text-slate-600">Create your first task and the priority engine will place it.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;
