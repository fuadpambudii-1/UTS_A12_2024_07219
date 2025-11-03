// Toggle Class Active //
const navbarNav = document.querySelector(".navbar-nav");
// Ketika hamburger menu di klik //
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};
// Klik di luar sidebar untuk menghilangkan nav //
const hamburger = document.querySelector("#hamburger-menu");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

// Product modal logic
const modal = document.getElementById("product-modal");
const modalImg = modal?.querySelector(".modal-img");
const modalTitle = modal?.querySelector("#modal-title");
const modalPrice = modal?.querySelector(".modal-price");
const modalDesc = modal?.querySelector(".modal-desc");

document.querySelectorAll(".product-card .btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    const card = btn.closest(".product-card");
    if (!card || !modal) return;
    const name = card.dataset.name || "";
    const price = card.dataset.price || "";
    const desc = card.dataset.desc || "";
    const img = card.dataset.img || card.querySelector("img")?.src || "";

    // populate
    if (modalImg) {
      modalImg.src = img;
      modalImg.alt = name;
    }
    if (modalTitle) modalTitle.textContent = name;
    if (modalPrice) modalPrice.textContent = price;
    if (modalDesc) modalDesc.textContent = desc;

    // show modal
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

// also bind quick buttons and overlay quick icons
document.querySelectorAll('[data-action="detail"]').forEach((el) => {
  el.addEventListener("click", function (e) {
    e.preventDefault();
    // find the card
    const card = el.closest(".product-card");
    if (!card) return;
    const fakeBtn = card.querySelector(".btn");
    if (fakeBtn) fakeBtn.click();
  });
});

// Wishlist toggle
document.querySelectorAll(".wish").forEach((w) => {
  w.addEventListener("click", function (e) {
    e.preventDefault();
    w.classList.toggle("active");
    // optional: persist to localStorage
    const card = w.closest(".product-card");
    if (card) {
      const id = card.dataset.name;
      const stored = JSON.parse(localStorage.getItem("wish") || "[]");
      if (w.classList.contains("active")) {
        if (!stored.includes(id)) stored.push(id);
      } else {
        const idx = stored.indexOf(id);
        if (idx > -1) stored.splice(idx, 1);
      }
      localStorage.setItem("wish", JSON.stringify(stored));
    }
  });
});

// Render rating stars based on data-rating
function renderRatings() {
  document.querySelectorAll(".rating").forEach((el) => {
    const val = parseFloat(el.dataset.rating) || 0;
    const full = Math.floor(val);
    const half = val - full >= 0.5;
    let html = "";
    for (let i = 0; i < full; i++) html += "★";
    if (half) html += "☆";
    const empty = 5 - full - (half ? 1 : 0);
    for (let i = 0; i < empty; i++) html += "☆";
    el.textContent = html + " " + val.toFixed(1);
  });
}
renderRatings();

// Search & sort functionality
const searchInput = document.getElementById("product-search");
const sortSelect = document.getElementById("product-sort");
const grid = document.querySelector(".products-grid");

function filterProducts() {
  const q = (searchInput?.value || "").toLowerCase().trim();
  document.querySelectorAll(".product-card").forEach((card) => {
    const name = (card.dataset.name || "").toLowerCase();
    const desc = (card.dataset.desc || "").toLowerCase();
    const visible = !q || name.includes(q) || desc.includes(q);
    card.style.display = visible ? "" : "none";
  });
}

function sortProducts() {
  const mode = sortSelect?.value || "default";
  const cards = Array.from(document.querySelectorAll(".product-card"));
  let sorted = cards;
  if (mode === "price-asc") {
    sorted = cards.sort(
      (a, b) => Number(a.dataset.price || 0) - Number(b.dataset.price || 0)
    );
  } else if (mode === "price-desc") {
    sorted = cards.sort(
      (a, b) => Number(b.dataset.price || 0) - Number(a.dataset.price || 0)
    );
  } else if (mode === "name-asc") {
    sorted = cards.sort((a, b) =>
      (a.dataset.name || "").localeCompare(b.dataset.name || "")
    );
  }
  // append in order
  sorted.forEach((c) => grid.appendChild(c));
}

searchInput?.addEventListener("input", function () {
  filterProducts();
});
sortSelect?.addEventListener("change", function () {
  sortProducts();
});

// close modal
modal
  ?.querySelectorAll(".modal-close, .modal-close-secondary")
  .forEach((el) => {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    });
  });

// click outside modal-inner closes it
modal?.addEventListener("click", function (e) {
  if (e.target === modal) {
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
});

// esc to close
document.addEventListener("keydown", function (e) {
  if (
    e.key === "Escape" &&
    modal &&
    modal.getAttribute("aria-hidden") === "false"
  ) {
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
});
