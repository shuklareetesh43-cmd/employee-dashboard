import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (localStorage.getItem("isAuthenticated") === "true") {
      navigate("/list");
    }
  }, [navigate]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!username || !password) {
      setError("Please enter username and password.");
      return;
    }

    if (username === "testuser" && password === "Test123") {
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("authUser", username);
      navigate("/list");
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <div className="min-h-screen hero-gradient flex items-center justify-center px-6">
      <div className="max-w-5xl w-full grid lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-brand-600">Secure Access</p>
          <h1 className="text-4xl font-semibold text-slate-900">Welcome to the Employee Dashboard</h1>
          <p className="text-slate-500">
            Manage employee insights, analytics, and geography from one professional hub.
          </p>
          <div className="flex gap-3">
            <div className="glass-card rounded-2xl px-4 py-3 shadow-soft">
              <p className="text-xs text-slate-500">Username</p>
              <p className="font-semibold text-slate-900">testuser</p>
            </div>
            <div className="glass-card rounded-2xl px-4 py-3 shadow-soft">
              <p className="text-xs text-slate-500">Password</p>
              <p className="font-semibold text-slate-900">Test123</p>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-8 shadow-soft">
          <h2 className="text-2xl font-semibold text-slate-900">Sign in</h2>
          <p className="text-sm text-slate-500">Use your credentials to continue.</p>

          {error && (
            <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-sm text-slate-600">Username</label>
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                placeholder="Enter username"
              />
            </div>
            <div>
              <label className="text-sm text-slate-600">Password</label>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                placeholder="Enter password"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-2xl bg-slate-900 py-3 text-white font-semibold hover:bg-slate-800 transition"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
