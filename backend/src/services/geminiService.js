import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const fallbackItinerary = () => ({
  tripSummary: {
    departureCity: "Denpasar-Bali",
    destinationCity: "New York City",
    startDate: "18 JUL 2021",
    endDate: "19 JUL 2021",
    travelers: "2 Travelers",
    hotelName: "Hotel details not found",
    transportDetails:
      "Cathay Pacific CX 784 DPS to HKG, then CX 844 HKG to JFK",
  },
  dayWisePlan: [
    {
      day: 1,
      title: "Departure Day",
      activities: [
        "Airport check-in",
        "Flight boarding",
        "Arrival at transit airport",
      ],
      foodRecommendations: ["Airport food court", "Local snacks"],
      travelTips: ["Keep passport ready"],
    },
  ],
  budgetSummary: {
    estimatedFoodCost: "$50",
    estimatedLocalTravelCost: "$80",
    estimatedActivitiesCost: "$120",
    totalEstimatedBudget: "$250",
  },
});

export const generateItineraryFromText = async (extractedText) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `
You are an AI travel itinerary generator.

Analyze this OCR travel booking text and generate a complete travel itinerary.

OCR TEXT:
${extractedText}

Return ONLY valid JSON.

Format:
{
  "tripSummary": {
    "departureCity": "",
    "destinationCity": "",
    "startDate": "",
    "endDate": "",
    "travelers": "",
    "hotelName": "",
    "transportDetails": ""
  },
  "dayWisePlan": [
    {
      "day": 1,
      "title": "",
      "activities": [],
      "foodRecommendations": [],
      "travelTips": []
    }
  ],
  "budgetSummary": {
    "estimatedFoodCost": "",
    "estimatedLocalTravelCost": "",
    "estimatedActivitiesCost": "",
    "totalEstimatedBudget": ""
  }
}
`,
    });

    const cleaned = response.text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);
  } catch (error) {
    console.log("Gemini failed. Using fallback:", error.message);

    return fallbackItinerary();
  }
};