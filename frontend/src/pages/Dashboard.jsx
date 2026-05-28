import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { CalendarCheck, FileText, Plane, Share2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import UploadBox from "../components/UploadBox";
import ItineraryCard from "../components/ItineraryCard";

import { Copy, Mail, Send } from "lucide-react";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const Dashboard = () => {
  const { user } = useAuth();
  const [itineraries, setItineraries] = useState([]);
  const [loading, setLoading] = useState(true);
const [shareItem, setShareItem] = useState(null);
  const fetchItineraries = async () => {
    try {
      const token = localStorage.getItem("travel_ai_token");

      const { data } = await axios.get(`${API_URL}/itineraries`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setItineraries(data.itineraries || []);
    } catch (error) {
      toast.error("Failed to load itineraries");
    } finally {
      setLoading(false);
    }
  };

  const deleteItinerary = async (id) => {
    try {
      const token = localStorage.getItem("travel_ai_token");

      await axios.delete(`${API_URL}/itineraries/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setItineraries((prev) => prev.filter((item) => item._id !== id));
      toast.success("Itinerary deleted");
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  useEffect(() => {
    fetchItineraries();
  }, []);

  const stats = useMemo(
    () => [
      {
        label: "Saved itineraries",
        value: itineraries.length,
        icon: CalendarCheck,
      },
      {
        label: "Documents processed",
        value: itineraries.length,
        icon: FileText,
      },
      {
        label: "Shareable plans",
        value: itineraries.filter((item) => item.isPublic).length,
        icon: Share2,
      },
    ],
    [itineraries]
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-6 text-white shadow-2xl backdrop-blur">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-sky-100">
              <Plane size={16} />
              TravelAI Dashboard
            </p>

            <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
              Welcome back, {user?.name}
            </h1>

            <p className="mt-3 max-w-2xl text-slate-300">
              Upload travel documents, generate AI-powered itineraries, save
              history, download PDFs, and share public travel plans.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur"
              >
                <Icon className="text-sky-300" size={22} />
                <p className="mt-3 text-3xl font-black">{value}</p>
                <p className="text-xs font-semibold text-slate-300">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8">
        <UploadBox onUploadSuccess={fetchItineraries} />
      </section>

      <section className="mt-10">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-300">
              History
            </p>
            <h2 className="mt-2 text-3xl font-black text-white">
              Your itinerary library
            </h2>
          </div>
          <p className="text-sm text-slate-300">
            View, delete, download, and share generated itineraries.
          </p>
        </div>

        {loading ? (
          <div className="grid gap-5 md:grid-cols-2">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="h-52 animate-pulse rounded-[1.75rem] bg-white/15"
              />
            ))}
          </div>
        ) : itineraries.length === 0 ? (
          <div className="rounded-[2rem] border border-white/10 bg-white p-10 text-center shadow-xl">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sky-100 text-4xl">
              ✈️
            </div>

            <h3 className="mt-5 text-2xl font-black text-slate-950">
              No itineraries yet
            </h3>

            <p className="mx-auto mt-2 max-w-xl text-slate-500">
              Upload your first flight ticket, hotel booking, or travel document
              to generate a polished AI-powered itinerary.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {itineraries.map((itinerary) => (
              <ItineraryCard
                key={itinerary._id}
                itinerary={itinerary}
                onDelete={deleteItinerary}
                 onShare={setShareItem}
/>
              
            ))}
          </div>
        )}
      </section>
      {shareItem && (
  <ShareModal itinerary={shareItem} onClose={() => setShareItem(null)} />
)}
    </main>
  );
};
const ShareModal = ({ itinerary, onClose }) => {
  const shareUrl = `${window.location.origin}/share/${itinerary._id}`;

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl);
    toast.success("Share link copied");
    onClose();
  };

  const shareWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(
        `Check out this AI travel itinerary: ${shareUrl}`
      )}`,
      "_blank"
    );
  };

  const shareTelegram = () => {
    window.open(
      `https://t.me/share/url?url=${encodeURIComponent(
        shareUrl
      )}&text=${encodeURIComponent("Check out this AI travel itinerary")}`,
      "_blank"
    );
  };

  const shareEmail = () => {
    const subject = "AI Travel Itinerary";
    const body = `Check out this AI-generated travel itinerary:\n\n${shareUrl}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, "_blank");
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-md">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-black text-slate-950">
              Share itinerary
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Send this public itinerary link anywhere.
            </p>
          </div>

          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-xl font-bold text-slate-500 hover:bg-slate-200"
          >
            ×
          </button>
        </div>

        <div className="mt-5 truncate rounded-2xl border border-slate-100 bg-slate-50 p-3 text-xs text-slate-500">
          {shareUrl}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <ShareButton icon={<Copy />} label="Copy Link" onClick={copyLink} />
          <ShareButton icon={<Send />} label="WhatsApp" onClick={shareWhatsApp} tone="green" />
          <ShareButton icon={<Send />} label="Telegram" onClick={shareTelegram} tone="sky" />
          <ShareButton icon={<Mail />} label="Gmail" onClick={shareEmail} tone="red" />
        </div>
      </div>
    </div>
  );
};

const ShareButton = ({ icon, label, onClick, tone = "slate" }) => {
  const toneMap = {
    slate: "bg-slate-100 text-slate-800 hover:bg-slate-200",
    green: "bg-green-100 text-green-700 hover:bg-green-200",
    sky: "bg-sky-100 text-sky-700 hover:bg-sky-200",
    red: "bg-red-100 text-red-700 hover:bg-red-200",
  };

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-2 rounded-2xl p-4 font-bold transition ${toneMap[tone]}`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
        {icon}
      </span>
      {label}
    </button>
  );
};
export default Dashboard;
