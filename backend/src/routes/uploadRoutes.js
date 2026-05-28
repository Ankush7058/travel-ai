import express from "express";
import { upload } from "../config/multer.js";
import { uploadDocuments } from "../controllers/uploadController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, upload.array("documents", 5), uploadDocuments);

export default router;