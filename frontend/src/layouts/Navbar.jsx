import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, Plane, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/login");
  };

  const navClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive
        ? "bg-white text-slate-950 shadow"
        : "text-slate-200 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 text-white shadow-lg shadow-sky-500/25">
            <Plane size={22} />
          </div>
          <div>
            <p className="text-lg font-black tracking-tight text-white">
              TravelAI
            </p>
            <p className="-mt-1 text-xs font-medium text-sky-200">
              OCR + Gemini planner
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>

          {user ? (
            <>
              <NavLink to="/dashboard" className={navClass}>
                Dashboard
              </NavLink>
              <button
                onClick={handleLogout}
                className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-slate-950"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={navClass}>
                Login
              </NavLink>
              <Link
                to="/register"
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:scale-[1.02]"
              >
                <Sparkles size={16} />
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-xl border border-white/10 bg-white/10 p-2 text-white md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-slate-950 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link
              onClick={() => setOpen(false)}
              to="/"
              className="rounded-xl px-4 py-3 font-semibold text-slate-200 hover:bg-white/10"
            >
              Home
            </Link>

            {user ? (
              <>
                <Link
                  onClick={() => setOpen(false)}
                  to="/dashboard"
                  className="rounded-xl px-4 py-3 font-semibold text-slate-200 hover:bg-white/10"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="rounded-xl bg-white px-4 py-3 font-bold text-slate-950"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  onClick={() => setOpen(false)}
                  to="/login"
                  className="rounded-xl px-4 py-3 font-semibold text-slate-200 hover:bg-white/10"
                >
                  Login
                </Link>
                <Link
                  onClick={() => setOpen(false)}
                  to="/register"
                  className="rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 px-4 py-3 text-center font-bold text-white"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
