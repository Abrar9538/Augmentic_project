import { LogOut, RefreshCw } from "lucide-react";
import { Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slices/authSlice.js";
import SocketBridge from "../components/SocketBridge.jsx";
import { fetchAnalytics } from "../redux/slices/analyticsSlice.js";
import { fetchTasks } from "../redux/slices/taskSlice.js";

const AppLayout = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleRefresh = () => {
    dispatch(fetchTasks());
    dispatch(fetchAnalytics());
  };

  return (
    <div className="min-h-screen bg-mist">
      <SocketBridge />
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-6">
          <div>
            <p className="text-sm font-medium text-mint">PulseBoard</p>
            <h1 className="text-2xl font-bold tracking-normal text-ink">Productivity Workspace</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-600 sm:inline">Signed in as {user?.name}</span>
            <button
              type="button"
              onClick={handleRefresh}
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              aria-label="Refresh"
              title="Refresh"
            >
              <RefreshCw size={18} />
            </button>
            <button
              type="button"
              onClick={() => dispatch(logout())}
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md bg-ink text-white hover:bg-slate-800"
              aria-label="Logout"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
