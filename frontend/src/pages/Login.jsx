import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Lock, Mail, Plane } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await login(form);
      toast.success("Login successful");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-white shadow-2xl lg:grid-cols-2">
        <div className="hidden bg-gradient-to-br from-sky-500 to-indigo-700 p-10 text-white lg:block">
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
                <Plane />
              </div>
              <h1 className="mt-8 text-4xl font-black">
                Welcome back to TravelAI
              </h1>
              <p className="mt-4 leading-7 text-sky-100">
                Continue generating smart itineraries from uploaded travel
                documents, manage history, and share public travel plans.
              </p>
            </div>

            <div className="rounded-3xl bg-white/10 p-5 backdrop-blur">
              <p className="text-sm text-sky-100">Assignment-ready workflow</p>
              <p className="mt-2 text-2xl font-black">
                Upload → OCR → Gemini → Itinerary
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={submitHandler} className="p-8 sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-600">
            Secure login
          </p>
          <h2 className="mt-3 text-4xl font-black text-slate-950">
            Sign in to dashboard
          </h2>
          <p className="mt-3 text-slate-500">
            Access your saved itineraries and generate new AI travel plans.
          </p>

          <label className="mt-8 block">
            <span className="font-semibold text-slate-700">Email</span>
            <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-sky-400">
              <Mail size={18} className="text-slate-400" />
              <input
                className="w-full bg-transparent outline-none"
                placeholder="you@example.com"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
          </label>

          <label className="mt-5 block">
            <span className="font-semibold text-slate-700">Password</span>
            <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-sky-400">
              <Lock size={18} className="text-slate-400" />
              <input
                className="w-full bg-transparent outline-none"
                placeholder="••••••••"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
          </label>

          <button
            disabled={loading}
            className="mt-7 flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 py-4 font-bold text-white shadow-lg shadow-sky-500/20 transition hover:scale-[1.01] disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="mt-6 text-center text-sm text-slate-500">
            New user?{" "}
            <Link className="font-bold text-sky-700" to="/register">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default Login;
