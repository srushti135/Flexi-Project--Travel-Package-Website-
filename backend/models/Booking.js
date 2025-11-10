// backend/models/Booking.js
import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
  {
    package: { type: mongoose.Schema.Types.ObjectId, ref: "Package", required: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    travelers: { type: Number, default: 1, min: 1 },
    startDate: { type: Date, required: true },
    notes: { type: String },
    status: { type: String, enum: ["PENDING", "CONFIRMED", "CANCELLED"], default: "PENDING" }
  },
  { timestamps: true }
);

export default mongoose.model("Booking", BookingSchema);
