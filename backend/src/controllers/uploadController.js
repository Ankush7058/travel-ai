import fs from "fs";
import cloudinary from "../config/cloudinary.js";
import { extractTextFromFile } from "../services/ocrService.js";
import { generateItineraryFromText } from "../services/geminiService.js";
import Itinerary from "../models/Itinerary.js";

const uploadToCloudinary = async (file) => {
  const isPdf = file.mimetype === "application/pdf";

  return await cloudinary.uploader.upload(file.path, {
    folder: "travelai/documents",
    resource_type: isPdf ? "raw" : "image",
    use_filename: true,
    unique_filename: true,
  });
};

const deleteTempFile = (filePath) => {
  if (filePath && fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};

export const uploadDocuments = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No files uploaded",
      });
    }

    const processedFiles = [];

    for (const file of req.files) {
      let cloudinaryResult = null;

      try {
        const extractedText = await extractTextFromFile(file.path, file.mimetype);

        const itinerary = await generateItineraryFromText(extractedText);

        cloudinaryResult = await uploadToCloudinary(file);

        const savedItinerary = await Itinerary.create({
          user: req.user._id,
          originalFileName: file.originalname,
          uploadedFile: {
            filename: file.filename,
            mimetype: file.mimetype,
            localPath: file.path,
            cloudinaryUrl: cloudinaryResult.secure_url,
            cloudinaryPublicId: cloudinaryResult.public_id,
            resourceType: cloudinaryResult.resource_type,
          },
          extractedText,
          tripSummary: itinerary.tripSummary,
          dayWisePlan: itinerary.dayWisePlan,
          budgetSummary: itinerary.budgetSummary,
        });

        processedFiles.push({
          id: savedItinerary._id,
          filename: file.filename,
          originalname: file.originalname,
          mimetype: file.mimetype,
          cloudinaryUrl: cloudinaryResult.secure_url,
          itinerary: savedItinerary,
        });
      } finally {
        deleteTempFile(file.path);
      }
    }

    res.status(201).json({
      success: true,
      message: "AI itinerary generated and saved successfully",
      files: processedFiles,
    });
  } catch (error) {
    console.log("UPLOAD CONTROLLER ERROR:", error);

    res.status(500).json({
      success: false,
      message: "OCR + AI processing failed",
      error: error.message,
    });
  }
};