import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Lock, Mail, Plane, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await register(form);
      toast.success("Account created");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-white shadow-2xl lg:grid-cols-2">
        <div className="hidden bg-gradient-to-br from-indigo-700 to-sky-500 p-10 text-white lg:block">
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
                <Plane />
              </div>
              <h1 className="mt-8 text-4xl font-black">
                Create smart travel plans in seconds
              </h1>
              <p className="mt-4 leading-7 text-sky-100">
                Upload your booking documents and let OCR + Gemini convert them
                into a professional day-wise itinerary.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <Stat value="OCR" label="Extract" />
              <Stat value="AI" label="Plan" />
              <Stat value="PDF" label="Export" />
            </div>
          </div>
        </div>

        <form onSubmit={submitHandler} className="p-8 sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-600">
            Start free
          </p>
          <h2 className="mt-3 text-4xl font-black text-slate-950">
            Create your account
          </h2>
          <p className="mt-3 text-slate-500">
            Generate, save, download, and share AI-powered itineraries.
          </p>

          <Input
            label="Full name"
            icon={<User size={18} />}
            placeholder="Your name"
            value={form.name}
            onChange={(value) => setForm({ ...form, name: value })}
          />

          <Input
            label="Email"
            icon={<Mail size={18} />}
            placeholder="you@example.com"
            type="email"
            value={form.email}
            onChange={(value) => setForm({ ...form, email: value })}
          />

          <Input
            label="Password"
            icon={<Lock size={18} />}
            placeholder="Minimum 6 characters"
            type="password"
            value={form.password}
            onChange={(value) => setForm({ ...form, password: value })}
          />

          <button
            disabled={loading}
            className="mt-7 flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 py-4 font-bold text-white shadow-lg shadow-sky-500/20 transition hover:scale-[1.01] disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Register"}
          </button>

          <p className="mt-6 text-center text-sm text-slate-500">
            Already registered?{" "}
            <Link className="font-bold text-sky-700" to="/login">
              Login
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
};

const Input = ({ label, icon, type = "text", placeholder, value, onChange }) => (
  <label className="mt-5 block">
    <span className="font-semibold text-slate-700">{label}</span>
    <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-sky-400">
      <span className="text-slate-400">{icon}</span>
      <input
        className="w-full bg-transparent outline-none"
        placeholder={placeholder}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
      />
    </div>
  </label>
);

const Stat = ({ value, label }) => (
  <div className="rounded-2xl bg-white/10 p-4">
    <p className="text-xl font-black">{value}</p>
    <p className="text-xs text-sky-100">{label}</p>
  </div>
);

export default Register;
