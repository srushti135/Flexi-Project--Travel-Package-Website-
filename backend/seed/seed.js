// backend/seed/seed.js
import "dotenv/config";
import mongoose from "mongoose";
import Package from "../models/Package.js";

async function run() {
  await mongoose.connect(process.env.MONGO_URI);

  await Package.deleteMany({});

  const items = [
    {
      title: "Kashmir",
      slug: "kashmir",
      location: "Kashmir",
      nights: 4, days: 5,
      price: 24999,
      shortDescription: "Serene lakes, snow-capped peaks, and shikara rides.",
      highlights: ["Dal Lake Shikara", "Gulmarg Gondola", "Pahalgam Valley"],
      tags: ["mountains", "snow", "nature"]
    },
    {
      title: "Thailand",
      slug: "thailand",
      location: "Thailand",
      nights: 4, days: 5,
      price: 38999,
      shortDescription: "Temples, beaches and vibrant street markets.",
      highlights: ["Bangkok City Tour", "Phuket Beach Day", "Phi Phi Islands"],
      tags: ["beach", "international", "nightlife"]
    },
    {
      title: "Kerala",
      slug: "kerala",
      location: "Kerala",
      nights: 4, days: 5,
      price: 27999,
      shortDescription: "Backwaters, tea gardens, and houseboat stays.",
      highlights: ["Alleppey Houseboat", "Munnar Tea Estate", "Kochi Fort"],
      tags: ["backwaters", "relax", "nature"]
    },
    {
      title: "Agra",
      slug: "agra",
      location: "Agra",
      nights: 2, days: 3,
      price: 12999,
      shortDescription: "A quick royal escape to the city of the Taj.",
      highlights: ["Taj Mahal Sunrise", "Agra Fort", "Mehtab Bagh"],
      tags: ["heritage", "weekend"]
    },
    {
      title: "Maldives",
      slug: "maldives",
      location: "Maldives",
      nights: 3, days: 4,
      price: 64999,
      shortDescription: "Turquoise waters and overwater villas.",
      highlights: ["Snorkeling", "Sandbank Visit", "Resort Stay"],
      tags: ["luxury", "beach", "international"]
    },
    {
      title: "Mauritius",
      slug: "mauritius",
      location: "Mauritius",
      nights: 4, days: 5,
      price: 59999,
      shortDescription: "Lagoon-side leisure with island tours.",
      highlights: ["Ile aux Cerfs", "North Island Tour", "South Island Tour"],
      tags: ["island", "international", "romantic"]
    }
  ];

  await Package.insertMany(items);
  console.log(`Seeded ${items.length} packages ✅`);
  await mongoose.disconnect();
}
run().catch((e) => { console.error(e); process.exit(1); });
