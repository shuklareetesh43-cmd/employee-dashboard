import { NavLink, useNavigate } from "react-router-dom";

const links = [
  { to: "/list", label: "List" },
  { to: "/chart", label: "Chart" },
  { to: "/map", label: "Map" },
];

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("authUser");
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="mx-auto flex items-center justify-between px-6 py-4 max-w-6xl">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-brand-600 text-white grid place-items-center shadow-soft">
            <span className="font-semibold">ED</span>
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-900">Employee Dashboard</p>
            <p className="text-xs text-slate-500">Operations Workspace</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-3">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium transition ${
                  isActive
                    ? "bg-brand-600 text-white shadow-soft"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-full text-sm font-semibold text-slate-700 hover:text-white hover:bg-slate-900 transition"
          >
            Logout
          </button>
        </nav>

        <div className="md:hidden" />
      </div>
    </header>
  );
};

export default Navbar;
