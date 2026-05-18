import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";
import { clearAuthError, loginUser, registerUser } from "../redux/slices/authSlice.js";

const AuthPage = () => {
  const dispatch = useDispatch();
  const { token, loading, error } = useSelector((state) => state.auth);
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch, mode]);

  if (token) return <Navigate to="/" replace />;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const action = mode === "login" ? loginUser : registerUser;
    dispatch(action(form));
  };

  return (
    <main className="grid min-h-screen bg-mist lg:grid-cols-[1fr_430px]">
      <section className="flex items-center px-6 py-10">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold text-mint">PulseBoard Mini SaaS</p>
          <h1 className="mt-3 text-4xl font-bold tracking-normal text-ink sm:text-5xl">
            Real-time task priority for focused teams.
          </h1>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {["JWT authentication", "Smart priority engine", "Live Socket.io updates"].map((item) => (
              <div key={item} className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
                <CheckCircle2 size={20} className="text-mint" />
                <p className="mt-3 text-sm font-semibold text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="flex items-center border-l border-slate-200 bg-white px-6 py-10">
        <form onSubmit={handleSubmit} className="mx-auto w-full max-w-sm">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-ink">{mode === "login" ? "Welcome back" : "Create workspace"}</h2>
            <p className="mt-1 text-sm text-slate-600">
              {mode === "login" ? "Login to manage your productivity board." : "Register to start tracking tasks."}
            </p>
          </div>
          <div className="mb-5 grid grid-cols-2 rounded-md bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`rounded px-3 py-2 text-sm font-semibold ${mode === "login" ? "bg-white shadow-sm" : "text-slate-600"}`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={`rounded px-3 py-2 text-sm font-semibold ${mode === "register" ? "bg-white shadow-sm" : "text-slate-600"}`}
            >
              Register
            </button>
          </div>
          <div className="space-y-4">
            {mode === "register" && (
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Name</span>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="focus-ring mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
                />
              </label>
            )}
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Email</span>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="focus-ring mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Password</span>
              <input
                required
                minLength="6"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="focus-ring mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
              />
            </label>
          </div>
          {error && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="focus-ring mt-5 w-full rounded-md bg-ink px-4 py-3 font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}
          </button>
          <p className="mt-5 text-center text-sm text-slate-500">
            <Link to="/" className="font-semibold text-mint">
              Protected dashboard
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
};

export default AuthPage;
