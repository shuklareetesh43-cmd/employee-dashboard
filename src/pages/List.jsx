import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import { fetchEmployees } from "../services/api";

const ITEMS_PER_PAGE = 8;

const List = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchEmployees();
        if (isMounted) {
          setEmployees(data);
          setError("");
        }
      } catch (err) {
        if (isMounted) {
          setError("Unable to load employee data. Please try again.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return employees;
    return employees.filter((employee) =>
      [employee.name, employee.city, String(employee.age), String(employee.salary)]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [employees, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = filtered.slice(start, start + ITEMS_PER_PAGE);

  const handleRowClick = (id) => {
    navigate(`/details/${id}`);
  };

  const handlePageChange = (nextPage) => {
    setPage(Math.min(Math.max(nextPage, 1), totalPages));
  };

  return (
    <div className="min-h-screen hero-gradient">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-600">Employee Directory</p>
              <h1 className="text-3xl font-semibold text-slate-900">Team Insights</h1>
              <p className="text-slate-500">Browse the workforce data and explore analytics.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/chart")}
                className="px-5 py-2 rounded-full bg-brand-600 text-white font-semibold shadow-soft hover:shadow-lift transition"
              >
                View Chart
              </button>
              <button
                onClick={() => navigate("/map")}
                className="px-5 py-2 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-brand-300 hover:text-brand-700 transition"
              >
                View Map
              </button>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 shadow-soft">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Total Employees</p>
                <p className="text-2xl font-semibold text-slate-900">{filtered.length}</p>
              </div>
              <div className="flex-1 md:max-w-sm">
                <input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                  }}
                  placeholder="Search by name, city, salary..."
                  className="w-full rounded-2xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                />
              </div>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 shadow-soft">
            {loading && <Loader label="Fetching employees" />}
            {error && !loading && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}
            {!loading && !error && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm table-hover">
                  <thead>
                    <tr className="text-left text-slate-500 border-b border-slate-200">
                      <th className="py-3 font-semibold">Employee Name</th>
                      <th className="py-3 font-semibold">Salary</th>
                      <th className="py-3 font-semibold">Age</th>
                      <th className="py-3 font-semibold">City</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentItems.map((employee) => (
                      <tr
                        key={employee.id}
                        onClick={() => handleRowClick(employee.id)}
                        className="cursor-pointer border-b border-slate-100 transition"
                      >
                        <td className="py-3 font-medium text-slate-900">{employee.name}</td>
                        <td className="py-3 text-slate-600">${employee.salary.toLocaleString()}</td>
                        <td className="py-3 text-slate-600">{employee.age}</td>
                        <td className="py-3 text-slate-600">{employee.city}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {!currentItems.length && (
                  <div className="text-center text-slate-500 py-8">No employees found.</div>
                )}
              </div>
            )}

            {!loading && !error && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-6">
                <p className="text-sm text-slate-500">
                  Showing {currentItems.length} of {filtered.length}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-1.5 rounded-full border border-slate-200 text-sm text-slate-600 disabled:opacity-50"
                  >
                    Prev
                  </button>
                  <span className="text-sm text-slate-600">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1.5 rounded-full border border-slate-200 text-sm text-slate-600 disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default List;
