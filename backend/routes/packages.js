// backend/routes/packages.js
import express from "express";
import Package from "../models/Package.js";

const router = express.Router();

// Admin check via header
function admin(req, res, next) {
  if (req.header("X-Admin-Key") !== process.env.ADMIN_KEY) {
    return res.status(401).json({ error: "unauthorized" });
  }
  next();
}

// GET /api/packages?q=&tag=&sort=price:asc
router.get("/", async (req, res) => {
  try {
    const { q, tag, sort } = req.query;
    const filter = {};
    if (q) filter.$or = [
      { title: { $regex: q, $options: "i" } },
      { location: { $regex: q, $options: "i" } },
      { tags: { $in: [q] } },
    ];
    if (tag) filter.tags = { $in: [tag] };

    let sortSpec = { createdAt: -1 };
    if (sort) {
      sortSpec = {};
      for (const part of String(sort).split(",")) {
        const [f, d] = part.split(":");
        sortSpec[f] = d === "asc" ? 1 : -1;
      }
    }

    const items = await Package.find(filter).sort(sortSpec).lean();
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: "server_error" });
  }
});

// GET /api/packages/:slug
router.get("/:slug", async (req, res) => {
  const pkg = await Package.findOne({ slug: req.params.slug }).lean();
  if (!pkg) return res.status(404).json({ error: "not_found" });
  res.json(pkg);
});

// POST /api/packages (admin)
router.post("/", admin, async (req, res) => {
  const created = await Package.create(req.body);
  res.status(201).json(created);
});

export default router;
