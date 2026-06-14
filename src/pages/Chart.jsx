import { useEffect, useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Loader from "../components/Loader";
import { fetchEmployees, getCachedEmployees } from "../services/api";

const Chart = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const cached = getCachedEmployees();
        if (cached.length) {
          setEmployees(cached);
        } else {
          const data = await fetchEmployees();
          if (isMounted) setEmployees(data);
        }
      } catch (err) {
        if (isMounted) setError("Unable to load chart data.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  const chartData = useMemo(
    () => employees.slice(0, 10).map((employee) => ({
      name: employee.name.split(" ")[0],
      salary: employee.salary,
    })),
    [employees]
  );

  return (
    <div className="min-h-screen hero-gradient">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="glass-card rounded-3xl p-8 shadow-soft">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-600">Salary Analytics</p>
            <h1 className="text-3xl font-semibold text-slate-900">Top 10 Employee Salaries</h1>
            <p className="text-slate-500">A quick snapshot of salary distribution.</p>
          </div>

          {loading && <Loader label="Preparing chart" />}
          {!loading && error && (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}
          {!loading && !error && (
            <div className="mt-8 w-full h-[380px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fill: "#475569", fontSize: 12 }} />
                  <YAxis
                    tick={{ fill: "#475569", fontSize: 12 }}
                    label={{ value: "Salary", angle: -90, position: "insideLeft", fill: "#64748b" }}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(59, 130, 246, 0.1)" }}
                    contentStyle={{ borderRadius: 16, borderColor: "#e2e8f0" }}
                    formatter={(value) => [`$${Number(value).toLocaleString()}`, "Salary"]}
                  />
                  <Bar dataKey="salary" fill="#3c6fff" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chart;
