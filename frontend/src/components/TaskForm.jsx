import { Plus, Save } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createTask } from "../redux/slices/taskSlice.js";

const initialForm = {
  title: "",
  description: "",
  category: "",
  status: "Pending",
  deadline: ""
};

const TaskForm = () => {
  const dispatch = useDispatch();
  const { mutating } = useSelector((state) => state.tasks);
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await dispatch(createTask(form));
    if (!result.error) setForm(initialForm);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-md border border-slate-200 bg-white p-4 shadow-soft">
      <div className="mb-4 flex items-center gap-2">
        <Plus size={18} className="text-mint" />
        <h2 className="text-lg font-semibold text-ink">Create Task</h2>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Title</span>
          <input
            required
            name="title"
            value={form.title}
            onChange={handleChange}
            className="focus-ring mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
            placeholder="Write API docs"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Category</span>
          <input
            required
            name="category"
            value={form.category}
            onChange={handleChange}
            className="focus-ring mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
            placeholder="Engineering"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Deadline</span>
          <input
            required
            type="datetime-local"
            name="deadline"
            value={form.deadline}
            onChange={handleChange}
            className="focus-ring mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Status</span>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="focus-ring mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </label>
        <label className="block md:col-span-2">
          <span className="text-sm font-medium text-slate-700">Description</span>
          <textarea
            required
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="3"
            className="focus-ring mt-1 w-full resize-none rounded-md border border-slate-200 px-3 py-2"
            placeholder="Capture the outcome, constraints, and next action."
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={mutating}
        className="focus-ring mt-4 inline-flex items-center gap-2 rounded-md bg-mint px-4 py-2 font-semibold text-white hover:bg-teal-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Save size={17} />
        {mutating ? "Saving..." : "Save Task"}
      </button>
    </form>
  );
};

export default TaskForm;
