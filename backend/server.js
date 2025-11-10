import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import packageRoutes from "./routes/packages.js";
import bookingRoutes from "./routes/bookings.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Routes
app.get("/health", (req, res) => res.json({ ok: true }));
app.use("/api/packages", packageRoutes);
app.use("/api/bookings", bookingRoutes);

// Connect DB + start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected ✅");
    app.listen(process.env.PORT, () =>
      console.log(`Server running → http://localhost:${process.env.PORT}`)
    );
  })
  .catch((err) => console.log("DB Error", err));
