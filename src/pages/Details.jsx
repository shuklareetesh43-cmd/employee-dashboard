import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import { fetchEmployees, getCachedEmployees } from "../services/api";

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const cached = getCachedEmployees();
        const found = cached.find((item) => String(item.id) === String(id));
        if (found) {
          if (isMounted) {
            setEmployee(found);
            setError("");
          }
        } else {
          const data = await fetchEmployees();
          const matched = data.find((item) => String(item.id) === String(id));
          if (isMounted) {
            if (matched) {
              setEmployee(matched);
              setError("");
            } else {
              setError("Employee not found.");
            }
          }
        }
      } catch (err) {
        if (isMounted) setError("Unable to load employee details.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, [id]);

  return (
    <div className="min-h-screen hero-gradient">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <button
          onClick={() => navigate("/list")}
          className="text-sm text-slate-600 hover:text-slate-900"
        >
          Back to list
        </button>

        <div className="mt-6 glass-card rounded-3xl p-8 shadow-soft">
          {loading && <Loader label="Loading details" />}
          {!loading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}
          {!loading && !error && employee && (
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-brand-600">Employee Details</p>
                <h1 className="text-3xl font-semibold text-slate-900">{employee.name}</h1>
                <p className="text-slate-500">Full profile and snapshot overview.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
                  <p className="text-xs text-slate-500">Employee ID</p>
                  <p className="text-lg font-semibold text-slate-900">{employee.id}</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
                  <p className="text-xs text-slate-500">City</p>
                  <p className="text-lg font-semibold text-slate-900">{employee.city}</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
                  <p className="text-xs text-slate-500">Age</p>
                  <p className="text-lg font-semibold text-slate-900">{employee.age}</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
                  <p className="text-xs text-slate-500">Salary</p>
                  <p className="text-lg font-semibold text-slate-900">${employee.salary.toLocaleString()}</p>
                </div>
              </div>

              <button
                onClick={() => navigate("/camera")}
                className="px-5 py-2 rounded-full bg-brand-600 text-white font-semibold shadow-soft hover:shadow-lift transition"
              >
                Capture Photo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Details;
