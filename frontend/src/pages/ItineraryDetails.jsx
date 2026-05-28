import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  ArrowLeft,
  CalendarDays,
  Download,
  FileText,
  Loader2,
  MapPin,
  Plane,
  Wallet,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const ItineraryDetails = () => {
  const { id } = useParams();
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  const fetchItinerary = async () => {
    try {
      const token = localStorage.getItem("travel_ai_token");

      const { data } = await axios.get(`${API_URL}/itineraries/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setItinerary(data.itinerary);
    } catch (error) {
      toast.error("Failed to load itinerary");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItinerary();
  }, [id]);

  if (loading) {
    return <PageLoader text="Loading itinerary..." />;
  }

  if (!itinerary) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 text-white">
        Itinerary not found.
      </main>
    );
  }

  const summary = itinerary.tripSummary || {};
  const budget = itinerary.budgetSummary || {};

  const downloadPDF = async () => {
    try {
      setDownloading(true);

      const element = document.getElementById("itinerary-pdf-content");

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${summary.destinationCity || "travel"}-itinerary.pdf`);
      toast.success("PDF downloaded");
    } catch (error) {
      toast.error("PDF download failed");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-bold text-sky-200 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <button
          onClick={downloadPDF}
          disabled={downloading}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-emerald-500/20 transition hover:scale-[1.02] disabled:opacity-60"
        >
          {downloading ? <Loader2 className="animate-spin" size={18} /> : <Download size={18} />}
          {downloading ? "Preparing PDF..." : "Download PDF"}
        </button>
      </div>

      <div id="itinerary-pdf-content" className="rounded-[2rem] bg-slate-50 p-4 sm:p-6">
        <section className="overflow-hidden rounded-[2rem] bg-white shadow-xl">
          <div className="bg-gradient-to-r from-sky-500 to-indigo-600 p-8 text-white">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold">
              <Plane size={16} />
              AI Generated Itinerary
            </p>

            <h1 className="mt-5 text-4xl font-black tracking-tight">
              {summary.departureCity || "Source"} →{" "}
              {summary.destinationCity || "Destination"}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-sky-100">
              <CalendarDays size={18} />
              {summary.startDate || "Start date"} - {summary.endDate || "End date"}
            </p>
          </div>

          <div className="grid gap-4 p-6 md:grid-cols-2">
            <Info label="Travelers" value={summary.travelers} />
            <Info label="Hotel" value={summary.hotelName} />
            <Info label="Transport" value={summary.transportDetails} />
            <Info label="Original File" value={itinerary.originalFileName} />
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
              <MapPin />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-700">
                Timeline
              </p>
              <h2 className="text-3xl font-black text-slate-950">
                Day-wise Plan
              </h2>
            </div>
          </div>

          <div className="space-y-5">
            {itinerary.dayWisePlan?.map((day) => (
              <div
                key={day._id || day.day}
                className="rounded-[1.75rem] border border-slate-100 bg-white p-6 shadow-lg"
              >
                <p className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-sm font-black text-indigo-700">
                  Day {day.day}
                </p>

                <h3 className="mt-3 text-2xl font-black text-slate-950">
                  {day.title}
                </h3>

                <List title="Activities" items={day.activities} />
                <List title="Food Recommendations" items={day.foodRecommendations} />
                <List title="Travel Tips" items={day.travelTips} />
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-[1.75rem] bg-white p-6 shadow-lg">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Wallet />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                Budget
              </p>
              <h2 className="text-3xl font-black text-slate-950">
                Budget Summary
              </h2>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Info label="Food" value={budget.estimatedFoodCost} />
            <Info label="Local Travel" value={budget.estimatedLocalTravelCost} />
            <Info label="Activities" value={budget.estimatedActivitiesCost} />
            <Info label="Total Budget" value={budget.totalEstimatedBudget} highlight />
          </div>
        </section>
      </div>
    </main>
  );
};

const PageLoader = ({ text }) => (
  <main className="flex min-h-[70vh] items-center justify-center px-4 text-white">
    <div className="rounded-3xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur">
      <Loader2 className="mx-auto animate-spin text-sky-300" size={38} />
      <p className="mt-4 font-bold">{text}</p>
    </div>
  </main>
);

const Info = ({ label, value, highlight }) => (
  <div
    className={`rounded-2xl p-4 ${
      highlight ? "bg-emerald-50" : "bg-slate-50"
    }`}
  >
    <p className="flex items-center gap-2 text-sm font-bold text-slate-500">
      <FileText size={15} />
      {label}
    </p>
    <p className="mt-2 font-black text-slate-950">{value || "Not available"}</p>
  </div>
);

const List = ({ title, items = [] }) => (
  <div className="mt-5">
    <h4 className="font-black text-slate-950">{title}</h4>
    <ul className="mt-3 grid gap-2">
      {items?.map((item, index) => (
        <li
          key={index}
          className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-slate-700"
        >
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default ItineraryDetails;
