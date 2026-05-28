import { Link } from "react-router-dom";
import { CalendarDays, ExternalLink, MapPin, Share2, Trash2 } from "lucide-react";

const ItineraryCard = ({ itinerary, onDelete, onShare }) => {
  const summary = itinerary.tripSummary || {};

  return (
    <article className="group relative rounded-[1.75rem] border border-slate-100 bg-white p-5 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-gradient-to-br from-sky-100 to-indigo-100" />

      <div className="relative">
        <div className="flex justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700">
              <CalendarDays size={14} />
              {summary.startDate || "Travel Plan"}
            </p>

            <h3 className="mt-4 text-xl font-black text-slate-950">
              {summary.departureCity || "Source"} →{" "}
              {summary.destinationCity || "Destination"}
            </h3>

            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
              <MapPin size={15} />
              {itinerary.originalFileName}
            </p>
          </div>

          <button
            onClick={() => onDelete(itinerary._id)}
            className="relative z-10 h-fit rounded-xl bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
            title="Delete itinerary"
          >
            <Trash2 size={18} />
          </button>
        </div>

        <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-600">
          {summary.transportDetails ||
            "AI generated travel plan with day-wise activities and suggestions."}
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to={`/itinerary/${itinerary._id}`}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-sky-500/20"
          >
            View Itinerary
            <ExternalLink size={16} />
          </Link>

          <button
            onClick={() => onShare(itinerary)}
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-2.5 text-sm font-bold text-white"
          >
            <Share2 size={16} />
            Share
          </button>
        </div>
      </div>
    </article>
  );
};

export default ItineraryCard;