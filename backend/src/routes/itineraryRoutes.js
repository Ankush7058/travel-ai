import express from "express";
import {
  getMyItineraries,
  getItineraryById,
  deleteItinerary,
    getPublicItinerary,
} from "../controllers/itineraryController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getMyItineraries);
router.get("/share/:id", getPublicItinerary);
router.get("/:id", protect, getItineraryById);
router.delete("/:id", protect, deleteItinerary);

export default router;