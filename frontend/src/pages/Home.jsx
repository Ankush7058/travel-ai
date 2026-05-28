import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  CalendarDays,
  CheckCircle2,
  CloudUpload,
  FileText,
  Globe2,
  Lock,
  MapPin,
  Plane,
  Share2,
  Sparkles,
  Wallet,
} from "lucide-react";

const features = [
  {
    icon: CloudUpload,
    title: "Upload your bookings",
    text: "Add flight tickets, hotel confirmations, train tickets, bus bookings, PDFs, or travel images in seconds.",
  },
  {
    icon: FileText,
    title: "Automatic document reading",
    text: "TravelAI reads your booking documents and extracts important trip details like dates, cities, timings, and transport.",
  },
  {
    icon: Bot,
    title: "AI-powered itinerary",
    text: "Get a clean day-wise travel plan with activities, food suggestions, travel tips, and budget guidance.",
  },
  {
    icon: Share2,
    title: "Share with anyone",
    text: "Share your itinerary with friends, family, or travel partners through link, WhatsApp, Telegram, or Gmail.",
  },
];

const steps = [
  {
    title: "Upload documents",
    text: "Drop your booking PDFs or images.",
  },
  {
    title: "AI reads your trip",
    text: "OCR extracts travel details from your files.",
  },
  {
    title: "Get itinerary",
    text: "Gemini AI creates a day-wise travel plan.",
  },
  {
    title: "Save and share",
    text: "Download, revisit, or share your trip anytime.",
  },
];

const benefits = [
  "No manual itinerary writing",
  "Keeps your travel plans organized",
  "Works with PDFs and images",
  "Day-wise activities and food ideas",
  "Budget summary included",
  "Shareable public travel plan",
];

const Home = () => {
  return (
    <main>
      <section className="relative overflow-hidden px-4 py-20 sm:py-24">
        <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute right-10 top-40 h-52 w-52 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-sky-100 backdrop-blur">
              <Sparkles size={16} />
              Your smart AI travel planning assistant
            </div>

            <h1 className="mt-6 max-w-4xl text-5xl font-black leading-tight tracking-tight text-white sm:text-6xl">
              Turn your travel bookings into a beautiful itinerary.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Upload your flight tickets, hotel bookings, train tickets, or
              travel documents. TravelAI reads them and creates a complete
              day-wise itinerary with activities, food ideas, travel tips, and
              budget details.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/register"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-indigo-500 px-7 py-4 font-bold text-white shadow-2xl shadow-sky-500/25 transition hover:scale-[1.02]"
              >
                Plan my trip
                <ArrowRight
                  className="transition group-hover:translate-x-1"
                  size={18}
                />
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur transition hover:bg-white hover:text-slate-950"
              >
                Open dashboard
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-slate-200">
              {[
                "PDF & image upload",
                "AI itinerary",
                "Budget summary",
                "Shareable link",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/10 px-4 py-2"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-r from-sky-400/30 to-indigo-500/30 blur-2xl" />

            <div className="relative rounded-[2rem] border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur">
              <div className="rounded-[1.5rem] bg-white p-5">
                <div className="rounded-3xl bg-slate-950 p-6 text-white">
                  <p className="text-sm font-semibold text-sky-300">
                    Sample AI itinerary
                  </p>

                  <h2 className="mt-2 text-3xl font-black">
                    Bali → New York
                  </h2>

                  <p className="mt-2 text-sm text-slate-300">
                    Created from an uploaded flight itinerary.
                  </p>

                  <div className="mt-6 space-y-4">
                    {[
                      "Day 1: Depart from Bali and transit through Hong Kong.",
                      "Day 2: Arrive at JFK, check in, and enjoy Midtown Manhattan.",
                      "Day 3: Visit Downtown Manhattan, Brooklyn Bridge, and local food spots.",
                    ].map((item) => (
                      <div
                        key={item}
                        className="rounded-2xl border border-white/10 bg-white/10 p-4 text-sm text-slate-100"
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                    <Metric value="3" label="Days" />
                    <Metric value="PDF" label="Download" />
                    <Metric value="Share" label="Public link" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-[0.25em] text-sky-300">
              How it works
            </p>

            <h2 className="mt-3 text-4xl font-black text-white">
              From booking documents to travel plan in minutes
            </h2>

            <p className="mt-4 text-slate-300">
              TravelAI removes the boring manual work of reading tickets,
              checking timings, and planning each day.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-lg font-black text-slate-950">
                  {index + 1}
                </div>

                <h3 className="mt-5 text-lg font-black text-white">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-3xl border border-white/10 bg-white p-6 shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                <Icon size={22} />
              </div>

              <h3 className="mt-5 text-xl font-black text-slate-950">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-white/10 bg-white/10 p-8 backdrop-blur lg:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-[0.25em] text-sky-300">
              Why use TravelAI?
            </p>

            <h2 className="mt-3 text-4xl font-black text-white">
              Keep every trip organized, readable, and easy to share.
            </h2>

            <p className="mt-4 text-slate-300">
              Whether you are planning a solo trip, family vacation, business
              travel, or group journey, TravelAI helps you convert scattered
              bookings into one clear itinerary.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {benefits.map((item) => (
              <div key={item} className="flex items-center gap-3 text-white">
                <CheckCircle2 className="text-emerald-300" size={20} />
                <span className="font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          <MiniCard
            icon={CalendarDays}
            title="Plan day by day"
            text="Get organized activities, travel tips, and food recommendations for every day."
          />

          <MiniCard
            icon={Wallet}
            title="Understand budget"
            text="See a simple estimated budget summary for food, transport, activities, and total cost."
          />

          <MiniCard
            icon={MapPin}
            title="Know the journey"
            text="View source city, destination, transport information, dates, travelers, and booking details."
          />
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-white p-8 text-center shadow-2xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-sky-400 to-indigo-500 text-white">
            <Plane size={30} />
          </div>

          <h2 className="mt-6 text-4xl font-black text-slate-950">
            Ready to create your next travel plan?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Upload your booking document and let TravelAI generate a polished
            itinerary you can save, download, and share.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-7 py-4 font-bold text-white"
            >
              Get started
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-2xl border border-slate-200 px-7 py-4 font-bold text-slate-950"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-4 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-slate-300 md:flex-row">
          <p>© 2026 TravelAI. Plan smarter trips with AI.</p>

          <div className="flex flex-wrap gap-4">
            <span className="inline-flex items-center gap-1">
              <Lock size={14} /> Secure login
            </span>

            <span className="inline-flex items-center gap-1">
              <Globe2 size={14} /> Public sharing
            </span>

            <span className="inline-flex items-center gap-1">
              <FileText size={14} /> PDF download
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
};

const Metric = ({ value, label }) => (
  <div className="rounded-2xl bg-white/10 p-3">
    <p className="text-2xl font-black">{value}</p>
    <p className="text-xs text-slate-300">{label}</p>
  </div>
);

const MiniCard = ({ icon: Icon, title, text }) => (
  <div className="rounded-3xl border border-white/10 bg-white/10 p-6 text-white backdrop-blur">
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sky-700">
      <Icon size={22} />
    </div>

    <h3 className="mt-5 text-xl font-black">{title}</h3>
    <p className="mt-3 text-sm leading-6 text-slate-300">{text}</p>
  </div>
);

export default Home;