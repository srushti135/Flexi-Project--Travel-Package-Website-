// backend/routes/bookings.js
import express from "express";
import Booking from "../models/Booking.js";

const router = express.Router();

// Create booking
router.post("/", async (req, res) => {
  try {
    const b = await Booking.create(req.body);
    res.status(201).json(b);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// (Optional) list by email: GET /api/bookings?email=...
router.get("/", async (req, res) => {
  const filter = req.query.email ? { email: req.query.email } : {};
  const list = await Booking.find(filter).sort({ createdAt: -1 }).populate("package").lean();
  res.json(list);
});

export default router;
