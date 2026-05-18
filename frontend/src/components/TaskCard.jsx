import { CheckCircle2, Clock, Pencil, Save, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTask, updateTask, updateTaskStatus } from "../redux/slices/taskSlice.js";
import { isHighPriority, isOverdue } from "../utils/priority.js";

const statuses = ["Pending", "In Progress", "Completed"];

const toInputDate = (value) => {
  const date = new Date(value);
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
};

const TaskCard = ({ task }) => {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({
    title: task.title,
    description: task.description,
    category: task.category,
    deadline: toInputDate(task.deadline)
  });

  const overdue = isOverdue(task);
  const high = isHighPriority(task);

  const handleSave = async () => {
    const result = await dispatch(updateTask({ id: task._id, updates: draft }));
    if (!result.error) setEditing(false);
  };

  const priorityClass = overdue
    ? "border-red-300 bg-red-50"
    : high
      ? "border-amber-300 bg-amber-50"
      : "border-slate-200 bg-white";

  return (
    <article className={`rounded-md border p-4 shadow-sm ${priorityClass}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          {editing ? (
            <input
              value={draft.title}
              onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
              className="focus-ring w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-lg font-semibold"
            />
          ) : (
            <h3 className="break-words text-lg font-semibold text-ink">{task.title}</h3>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded bg-slate-100 px-2 py-1 text-slate-700">{task.category}</span>
            <span className="rounded bg-white px-2 py-1 text-slate-700">Priority {task.priorityScore}</span>
            {high && <span className="rounded bg-amber px-2 py-1 text-white">High Priority</span>}
            {overdue && <span className="rounded bg-coral px-2 py-1 text-white">Overdue</span>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {editing ? (
            <>
              <button
                type="button"
                onClick={handleSave}
                className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-md bg-mint text-white"
                aria-label="Save task"
                title="Save task"
              >
                <Save size={17} />
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700"
                aria-label="Cancel edit"
                title="Cancel edit"
              >
                <X size={17} />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700"
                aria-label="Edit task"
                title="Edit task"
              >
                <Pencil size={16} />
              </button>
              <button
                type="button"
                onClick={() => dispatch(deleteTask(task._id))}
                className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-md bg-coral text-white"
                aria-label="Delete task"
                title="Delete task"
              >
                <Trash2 size={16} />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="mt-4">
        {editing ? (
          <textarea
            value={draft.description}
            onChange={(event) => setDraft((current) => ({ ...current, description: event.target.value }))}
            rows="3"
            className="focus-ring w-full resize-none rounded-md border border-slate-200 bg-white px-3 py-2"
          />
        ) : (
          <p className="break-words text-sm leading-6 text-slate-700">{task.description}</p>
        )}
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {editing ? (
          <>
            <input
              value={draft.category}
              onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value }))}
              className="focus-ring rounded-md border border-slate-200 bg-white px-3 py-2"
            />
            <input
              type="datetime-local"
              value={draft.deadline}
              onChange={(event) => setDraft((current) => ({ ...current, deadline: event.target.value }))}
              className="focus-ring rounded-md border border-slate-200 bg-white px-3 py-2"
            />
          </>
        ) : (
          <>
            <p className="inline-flex items-center gap-2 text-sm text-slate-600">
              <Clock size={16} /> Due {new Date(task.deadline).toLocaleString()}
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-slate-600">
              <CheckCircle2 size={16} /> Created {new Date(task.createdAt).toLocaleDateString()}
            </p>
          </>
        )}
        <select
          value={task.status}
          onChange={(event) => dispatch(updateTaskStatus({ id: task._id, status: event.target.value }))}
          className="focus-ring rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800"
        >
          {statuses.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </div>
    </article>
  );
};

export default TaskCard;
