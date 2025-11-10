// backend/models/Package.js
import mongoose from "mongoose";

const PackageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true }, // e.g., "kashmir"
    location: { type: String, required: true },
    nights: { type: Number, required: true, min: 1 },
    days: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
    shortDescription: { type: String, required: true },
    highlights: { type: [String], default: [] },
    tags: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model("Package", PackageSchema);
