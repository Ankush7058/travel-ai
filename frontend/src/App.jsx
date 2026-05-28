import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./layouts/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ItineraryDetails from "./pages/ItineraryDetails";
import ShareItinerary from "./pages/ShareItinerary";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => (
  <BrowserRouter>
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#bae6fd_0,transparent_28%),linear-gradient(135deg,#020617_0%,#0f172a_42%,#172554_100%)] text-slate-900">
      <Navbar />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "16px",
            background: "#0f172a",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.12)",
          },
        }}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/itinerary/:id"
          element={
            <ProtectedRoute>
              <ItineraryDetails />
            </ProtectedRoute>
          }
        />

        <Route path="/share/:id" element={<ShareItinerary />} />
      </Routes>
    </div>
  </BrowserRouter>
);

export default App;
