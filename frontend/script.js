// frontend/script.js
const API_BASE = "http://localhost:8080/api";
const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const modal = document.getElementById("detailsModal");

let PACKAGES = [];
let selected = null;

function imgFor(slug) {
  return `./images/${slug}.jpg`;
}

// Build one card like the screenshot (big rounded tile with overlay)
function card(pkg) {
  const wrap = document.createElement("div");
  wrap.className = "card cursor-pointer transition-transform hover:scale-[1.01] shadow-sm";
  wrap.innerHTML = `
    <img src="${imgFor(pkg.slug)}" alt="${pkg.title}" loading="lazy">
    <div class="shade"></div>
    <div class="label">
      <div class="title uppercase tracking-wide">${pkg.title}</div>
      <div class="sub">${pkg.nights} Nights / ${pkg.days} Days</div>
    </div>
  `;
  wrap.addEventListener("click", () => openDetails(pkg));
  return wrap;
}

// Smart layout like the screenshot: 1 big, 2 small, 1 big, 2 small
function renderGrid(items) {
  grid.innerHTML = "";
  if (!items.length) {
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  // responsive grid sizing
  items.forEach((p, i) => {
    const c = card(p);
    // give the first and fourth larger span on desktop like the sample
    if (i % 3 === 0) c.classList.add("md:col-span-2", "md:row-span-2");
    grid.appendChild(c);
  });
}

async function load() {
  const res = await fetch(`${API_BASE}/packages?sort=createdAt:asc`);
  PACKAGES = await res.json();
  // Ensure order matches: Kashmir, Thailand, Kerala, Agra, Maldives, Mauritius
  const order = ["kashmir", "thailand", "kerala", "agra", "maldives", "mauritius"];
  PACKAGES.sort((a,b)=> order.indexOf(a.slug) - order.indexOf(b.slug));
  renderGrid(PACKAGES);
}

function openDetails(pkg) {
  selected = pkg;
  document.getElementById("d-title").textContent = pkg.title;
  document.getElementById("d-sub").textContent = `${pkg.location} • ${pkg.nights} Nights / ${pkg.days} Days`;
  document.getElementById("d-price").textContent = pkg.price.toLocaleString("en-IN");
  const ul = document.getElementById("d-highlights");
  ul.innerHTML = (pkg.highlights || []).map(h => `<li>${h}</li>`).join("");

  modal.showModal();
}

// Booking form handlers
document.getElementById("b-cancel").addEventListener("click", () => modal.close());
document.getElementById("d-close").addEventListener("click", () => modal.close());
document.getElementById("bookingForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!selected) return;

  const body = {
    package: selected._id,
    fullName: document.getElementById("b-fullName").value.trim(),
    email: document.getElementById("b-email").value.trim(),
    phone: document.getElementById("b-phone").value.trim(),
    travelers: Number(document.getElementById("b-travelers").value || 1),
    startDate: document.getElementById("b-startDate").value,
    notes: document.getElementById("b-notes").value.trim(),
  };

  const res = await fetch(`${API_BASE}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (res.ok) {
    alert("Booking submitted! We’ll contact you shortly.");
    modal.close();
    e.target.reset();
  } else {
    const err = await res.json().catch(() => ({}));
    alert("Failed: " + (err.error || "Unknown error"));
  }
});

load();
