import express from "express";
import multer from "multer";
import cloudinary, { uploadBufferOrFallback } from "../utils/cloudinary.js";
import { requireAuth } from "../middleware/auth.js";
import Report from "../models/Report.js";
import rateLimit from "express-rate-limit";
import { reportSchema } from "../middleware/validators.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) cb(new Error("Only images allowed"), false);
    else cb(null, true);
  }
});

const submitLimiter = rateLimit({ windowMs: 60*1000, max: 20 });

// Create report
router.post("/", requireAuth, submitLimiter, upload.single("photo"), async (req, res, next) => {
  try {
    const { error, value } = reportSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    if (!req.file) return res.status(400).json({ message: "Photo required" });

    // upload to cloudinary or fallback to data URL if creds missing
    const uploaded = await uploadBufferOrFallback(req.file.buffer);
    const photoURL = uploaded.secure_url;

    const report = new Report({
      userId: req.user._id,
      category: value.category,
      photoURL,
      location: { type: "Point", coordinates: [parseFloat(req.body.lng), parseFloat(req.body.lat)] }
    });
    await report.save();

    // notify admins (room: "admin" and also department rooms like "Garbage")
    const io = global._io;
    if (io) {
      io.to("admin").emit("new-report", report);
      io.to(value.category).emit("new-report", report);
      io.to(String(req.user._id)).emit("report-updated", report); // user room
    }

    res.status(201).json(report);
  } catch (e) { next(e); }
});

// Helper upload stream wrapper
function uploadStream(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder: "reports" }, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
    stream.end(buffer);
  });
}

// Get reports for user
router.get("/:userId", requireAuth, async (req, res, next) => {
  try {
    if (req.user._id.toString() !== req.params.userId && req.user.role !== "admin" && req.user.role !== "department")
      return res.status(403).json({ message: "Forbidden" });

    const reports = await Report.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (e) { next(e); }
});

// Admin fetch all (with optional category filter)
router.get("/", requireAuth, async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    const reports = await Report.find(filter).populate("userId", "name email").sort({ createdAt: -1 });
    res.json(reports);
  } catch (e) { next(e); }
});

// Update status
router.patch("/:id", requireAuth, rateLimit({ windowMs: 60*1000, max: 50 }), async (req, res, next) => {
  try {
    const { status, assignedTo } = req.body;
    const r = await Report.findById(req.params.id);
    if (!r) return res.status(404).json({ message: "Not found" });
    if (status) r.status = status;
    if (assignedTo) r.assignedTo = assignedTo;
    await r.save();

    const io = global._io;
    if (io) {
      io.to(String(r.userId)).emit("report-updated", r);
      io.to("admin").emit("report-updated", r);
      io.to(r.category).emit("report-updated", r);
    }

    res.json(r);
  } catch (e) { next(e); }
});

export default router;
