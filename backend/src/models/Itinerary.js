import mongoose from "mongoose";

const itinerarySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    originalFileName: {
      type: String,
      required: true,
    },

    uploadedFile: {
      filename: String,
      mimetype: String,
      localPath: String,
      cloudinaryUrl: String,
      cloudinaryPublicId: String,
      resourceType: String,
    },

    extractedText: {
      type: String,
      required: true,
    },

    tripSummary: {
      departureCity: String,
      destinationCity: String,
      startDate: String,
      endDate: String,
      travelers: String,
      hotelName: String,
      transportDetails: String,
    },

    dayWisePlan: [
      {
        day: Number,
        title: String,
        activities: [String],
        foodRecommendations: [String],
        travelTips: [String],
      },
    ],

    budgetSummary: {
      estimatedFoodCost: String,
      estimatedLocalTravelCost: String,
      estimatedActivitiesCost: String,
      totalEstimatedBudget: String,
    },

    isPublic: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Itinerary = mongoose.model("Itinerary", itinerarySchema);

export default Itinerary;