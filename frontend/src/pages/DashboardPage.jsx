import { Activity, CalendarCheck, ClipboardList, Hourglass, TimerReset } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CategoryDistribution from "../components/CategoryDistribution.jsx";
import StatCard from "../components/StatCard.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
import { fetchAnalytics } from "../redux/slices/analyticsSlice.js";
import { fetchTasks, refreshPriorities } from "../redux/slices/taskSlice.js";

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.tasks);
  const { stats } = useSelector((state) => state.analytics);

  useEffect(() => {
    dispatch(fetchTasks());
    dispatch(fetchAnalytics());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchAnalytics());
  }, [dispatch, items.length]);

  useEffect(() => {
    const interval = window.setInterval(() => dispatch(refreshPriorities()), 60_000);
    return () => window.clearInterval(interval);
  }, [dispatch]);

  const completionRate = stats.totalTasks ? Math.round((stats.completedTasks / stats.totalTasks) * 100) : 0;

  return (
    <div className="grid gap-6">
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Total" value={stats.totalTasks} />
        <StatCard label="Completed" value={stats.completedTasks} tone="mint" />
        <StatCard label="Pending" value={stats.pendingTasks} tone="amber" />
        <StatCard label="In Progress" value={stats.inProgressTasks} />
        <StatCard label="Done Today" value={stats.tasksCompletedToday} tone="coral" />
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-4">
          <TaskForm />
          {error && <p className="rounded-md bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p>}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-ink">Priority Queue</h2>
              <p className="text-sm text-slate-600">Sorted automatically by deadline pressure and creation time.</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">
              <TimerReset size={16} className="text-mint" />
              Live priority refresh
            </div>
          </div>
          <TaskList tasks={items} loading={loading} />
        </div>

        <aside className="grid content-start gap-4">
          <div className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-lg font-semibold text-ink">Productivity Insights</h2>
            <div className="mt-4 grid gap-3">
              <p className="flex items-center gap-2 text-sm text-slate-700">
                <ClipboardList size={17} className="text-mint" />
                Completion rate: <strong>{completionRate}%</strong>
              </p>
              <p className="flex items-center gap-2 text-sm text-slate-700">
                <Activity size={17} className="text-coral" />
                Most active category: <strong>{stats.mostActiveCategory}</strong>
              </p>
              <p className="flex items-center gap-2 text-sm text-slate-700">
                <Hourglass size={17} className="text-amber" />
                Active workload: <strong>{stats.pendingTasks + stats.inProgressTasks}</strong>
              </p>
              <p className="flex items-center gap-2 text-sm text-slate-700">
                <CalendarCheck size={17} className="text-mint" />
                Completed today: <strong>{stats.tasksCompletedToday}</strong>
              </p>
            </div>
          </div>
          <CategoryDistribution distribution={stats.categoryDistribution} />
        </aside>
      </section>
    </div>
  );
};

export default DashboardPage;
