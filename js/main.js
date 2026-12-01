/* ==========================================================================
   MSB Multifunctional Gym — Editable Configuration & Interactive Logic
   Edit the CONFIG object below to update business details, hours, or links.
   Edit /data/content.json to update zones, programs, facilities, and gallery.
   ========================================================================== */

const CONFIG = {
  businessName: "MSB Multifunctional Gym",
  category: "Gym",
  address: {
    street: "27, Sut Girni Rd, Sukhad Sahwas Nagar, Laxmi Nagar, Gadia Vihar",
    landmark: "2nd floor, above Vedant Bal Rugnalay, Sut Girni Chowk, opposite Indian Oil Petrol Pump",
    city: "Chhatrapati Sambhajinagar",
    state: "Maharashtra",
    pincode: "431009"
  },
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Msb+Multifunctional+Gym+27+Sut+Girni+Rd+Gadia+Vihar+Chhatrapati+Sambhajinagar+431009",
  coordinates: {
    lat: "",
    lng: ""
  },
  contact: {
    primaryPhone: "+91 73918 66701",
    secondaryPhones: ["8857075121", "8600696357"],
    whatsappAvailable: true,
    whatsappPrefill: "Hi MSB Multifunctional Gym, I would like to know more about memberships and gym timings."
  },
  hours: {
    monday: "06:00 AM - 10:00 PM",
    tuesday: "06:00 AM - 10:00 PM",
    wednesday: "06:00 AM - 10:00 PM",
    thursday: "06:00 AM - 10:00 PM",
    friday: "06:00 AM - 10:00 PM",
    saturday: "06:00 AM - 10:00 PM",
    sunday: "Closed",
    holidayNotes: ""
  },
  ratings: {
    googleRating: 4.5,
    googleReviewCount: 313
  },
  socialLinks: {
    instagram: "https://www.instagram.com/msb_multifunctional_gym/",
    facebook: "https://www.facebook.com/msbmultifunctionalgym/",
    website: ""
  },
  facilities: [
    "8,000 sq. ft. floor area",
    "Restrooms",
    "Air conditioning",
    "Music system",
    "Google Pay & NFC payments"
  ],
  services: [
    "Weight training",
    "Strength training",
    "Cardio",
    "CrossFit",
    "Zumba",
    "Yoga",
    "Power Yoga",
    "Aerobics",
    "Dance",
    "Tabata",
    "HIIT",
    "Kickboxing",
    "Abs training",
    "Circuit training",
    "Personal training",
    "Nutrition counseling",
    "Outdoor treks",
    "Box cricket"
  ],
  pricing: {
    membershipRequired: true,
    estimatedMonthlyFeeINR: "",
    dayPassAvailable: ""
  },
  team: {
    owners: [],
    trainers: []
  },
  popularTimes: {
    peak: "Monday to Friday evenings",
    quiet: "Monday to Friday afternoons, Saturday morning to afternoon"
  },
  accessibility: ""
};

/* ==========================================================================
   SVG Icon Helpers
   ========================================================================== */
const ICONS = {
  dumbbell: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 6.5h11"/><path d="M6.5 17.5h11"/><path d="M3 10v4"/><path d="M21 10v4"/><path d="M6 8v8"/><path d="M18 8v8"/><path d="M9 12h6"/></svg>`,
  flame: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  "heart-pulse": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>`,
  compass: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  maximize: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>`,
  wind: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`,
  music: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  door: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"/></svg>`,
  smartphone: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
  users: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  sparkles: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
  layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`
};

/* ==========================================================================
   Initialize Page
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  initPreviewRibbon();
  initMobileMenu();
  initScrollReveal();
  initCountUp();
  loadContent();
});

function sanitizeDigits(phone) {
  return (phone || "").replace(/[^\d]/g, "");
}

function applyConfig() {
  // Business name
  document.querySelectorAll('[data-config="businessName"]').forEach((el) => {
    el.textContent = CONFIG.businessName;
  });

  // Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Phone & WhatsApp links
  const cleanPhone = sanitizeDigits(CONFIG.contact.primaryPhone);
  const telHref = cleanPhone ? `tel:+${cleanPhone}` : "";
  const waHref =
    CONFIG.contact.whatsappAvailable && cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(CONFIG.contact.whatsappPrefill)}`
      : "";

  document.querySelectorAll('[data-link="call"]').forEach((el) => {
    if (telHref) el.setAttribute("href", telHref);
    else el.hidden = true;
  });

  document.querySelectorAll('[data-link="whatsapp"]').forEach((el) => {
    if (waHref) el.setAttribute("href", waHref);
    else el.hidden = true;
  });

  document.querySelectorAll('[data-link="instagram"]').forEach((el) => {
    if (CONFIG.socialLinks.instagram) el.setAttribute("href", CONFIG.socialLinks.instagram);
    else el.hidden = true;
  });

  const fbItem = document.getElementById("footerFacebookItem");
  const fbLink = document.querySelector('[data-link="facebook"]');
  if (CONFIG.socialLinks.facebook && fbLink) {
    fbLink.setAttribute("href", CONFIG.socialLinks.facebook);
  } else if (fbItem) {
    fbItem.hidden = true;
  }

  // Hero & About rating badge (only shown if real values exist)
  const heroRatingBadge = document.getElementById("heroRatingBadge");
  const heroRatingText = document.getElementById("heroRatingText");
  const aboutRatingChip = document.getElementById("aboutRatingChip");
  const aboutRatingNum = document.getElementById("aboutRatingNum");

  if (CONFIG.ratings && CONFIG.ratings.googleRating && CONFIG.ratings.googleReviewCount) {
    if (heroRatingBadge && heroRatingText) {
      heroRatingText.textContent = `${CONFIG.ratings.googleRating} / 5 · ${CONFIG.ratings.googleReviewCount} Google Reviews`;
      heroRatingBadge.hidden = false;
    }
    if (aboutRatingNum) {
      aboutRatingNum.textContent = CONFIG.ratings.googleRating;
    }
  } else {
    if (heroRatingBadge) heroRatingBadge.hidden = true;
    if (aboutRatingChip) aboutRatingChip.hidden = true;
  }

  // Visit Us: Address & Landmark
  const addr = CONFIG.address;
  const addressParts = [addr.street, addr.city, addr.state, addr.pincode].filter(Boolean);
  const visitAddressRow = document.getElementById("visitAddressRow");
  const visitAddressText = document.getElementById("visitAddressText");
  const visitLandmarkText = document.getElementById("visitLandmarkText");

  if (addressParts.length && visitAddressText) {
    visitAddressText.textContent = addressParts.join(", ");
    if (addr.landmark && visitLandmarkText) {
      visitLandmarkText.textContent = `Landmark: ${addr.landmark}`;
    }
  } else if (visitAddressRow) {
    visitAddressRow.hidden = true;
  }

  // Visit Us: Hours
  const hoursTable = document.getElementById("hoursTable");
  const visitHoursRow = document.getElementById("visitHoursRow");
  const dayOrder = [
    ["Monday – Saturday", CONFIG.hours.monday],
    ["Sunday", CONFIG.hours.sunday]
  ];
  if (hoursTable && CONFIG.hours.monday) {
    hoursTable.innerHTML = dayOrder
      .filter(([, val]) => Boolean(val))
      .map(([label, val]) => `<tr><td>${label}</td><td>${val}</td></tr>`)
      .join("");
  } else if (visitHoursRow) {
    visitHoursRow.hidden = true;
  }

  // Popular times
  const popularTimesText = document.getElementById("popularTimesText");
  if (popularTimesText && CONFIG.popularTimes && (CONFIG.popularTimes.peak || CONFIG.popularTimes.quiet)) {
    const parts = [];
    if (CONFIG.popularTimes.peak) parts.push(`Peak: ${CONFIG.popularTimes.peak}`);
    if (CONFIG.popularTimes.quiet) parts.push(`Quieter: ${CONFIG.popularTimes.quiet}`);
    popularTimesText.textContent = parts.join(" · ");
  }

  // Visit Us: Phones
  const visitPhoneText = document.getElementById("visitPhoneText");
  const visitSecondaryPhones = document.getElementById("visitSecondaryPhones");
  const footerPhoneLink = document.getElementById("footerPhoneLink");

  if (visitPhoneText && CONFIG.contact.primaryPhone) {
    visitPhoneText.innerHTML = `<a href="${telHref}" style="color: var(--accent-primary); font-weight: 700;">${CONFIG.contact.primaryPhone}</a>`;
  }
  if (footerPhoneLink && CONFIG.contact.primaryPhone) {
    footerPhoneLink.textContent = CONFIG.contact.primaryPhone;
  }
  if (visitSecondaryPhones && Array.isArray(CONFIG.contact.secondaryPhones) && CONFIG.contact.secondaryPhones.length) {
    visitSecondaryPhones.textContent = `Additional enquiry numbers: ${CONFIG.contact.secondaryPhones.join(", ")}`;
  }

  // Directions link
  const directionsBtn = document.getElementById("directionsBtn");
  if (directionsBtn) {
    if (CONFIG.googleMapsUrl) {
      directionsBtn.setAttribute("href", CONFIG.googleMapsUrl);
    } else {
      directionsBtn.hidden = true;
    }
  }
}

/* ==========================================================================
   Preview Ribbon & Mobile Menu
   ========================================================================== */
function initPreviewRibbon() {
  const ribbon = document.getElementById("previewRibbon");
  const closeBtn = document.getElementById("closePreviewRibbon");
  if (!ribbon || !closeBtn) return;

  closeBtn.addEventListener("click", () => {
    ribbon.remove();
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    menu.hidden = expanded;
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.hidden = true;
    });
  });
}

/* ==========================================================================
   Load /data/content.json & Render Sections
   ========================================================================== */
async function loadContent() {
  try {
    const res = await fetch("data/content.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    renderZones(data.zones || []);
    renderPrograms(data.programs || []);
    renderFacilities(data.facilities || []);
    renderReasons(data.whyTrainHere || []);
    renderGallery(data.gallery || []);
    initScrollReveal();
  } catch (err) {
    console.error("Failed to load content.json:", err);
  }
}

function renderZones(zones) {
  const grid = document.getElementById("zonesGrid");
  if (!grid) return;

  grid.innerHTML = zones
    .map(
      (z) => `
      <article class="zone-card reveal">
        <div class="zone-card__media">
          <img
            src="${z.image}"
            alt="${z.alt}"
            width="${z.width}"
            height="${z.height}"
            loading="lazy"
            decoding="async"
            data-orientation="${z.orientation}"
            style="--img-aspect: ${z.width} / ${z.height}; --img-pos: ${z.objectPosition || "center center"};"
          >
        </div>
        <div class="zone-card__body">
          <span class="zone-card__tag">${z.tag}</span>
          <h3 class="zone-card__title">${z.title}</h3>
          <p class="zone-card__desc">${z.description}</p>
        </div>
      </article>
    `
    )
    .join("");
}

function renderPrograms(programs) {
  const grid = document.getElementById("programsGrid");
  if (!grid) return;

  grid.innerHTML = programs
    .map(
      (p) => `
      <article class="program-card reveal">
        <div class="program-card__head">
          <div class="program-card__icon">${ICONS[p.icon] || ICONS.dumbbell}</div>
          <h3 class="program-card__title">${p.category}</h3>
        </div>
        <ul class="program-tags">
          ${p.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </article>
    `
    )
    .join("");
}

function renderFacilities(facilities) {
  const grid = document.getElementById("facilitiesGrid");
  if (!grid) return;

  grid.innerHTML = facilities
    .map(
      (f) => `
      <article class="facility-card reveal">
        <div class="facility-card__icon">${ICONS[f.icon] || ICONS.sparkles}</div>
        <div>
          <h3 class="facility-card__title">${f.label}</h3>
          <p class="facility-card__detail">${f.detail}</p>
        </div>
      </article>
    `
    )
    .join("");
}

function renderReasons(reasons) {
  const grid = document.getElementById("reasonsGrid");
  if (!grid) return;

  grid.innerHTML = reasons
    .map(
      (r) => `
      <article class="reason-card reveal">
        <div class="reason-card__icon">${ICONS[r.icon] || ICONS.users}</div>
        <h3 class="reason-card__title">${r.title}</h3>
        <p class="reason-card__desc">${r.description}</p>
      </article>
    `
    )
    .join("");
}

function renderGallery(items) {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;

  grid.innerHTML = items
    .map(
      (item, index) => `
      <figure class="gallery-item reveal">
        <button
          type="button"
          class="gallery-item__btn"
          data-gallery-index="${index}"
          aria-label="Open photo: ${item.caption}"
        >
          <img
            src="${item.src}"
            alt="${item.alt}"
            width="${item.width}"
            height="${item.height}"
            loading="lazy"
            decoding="async"
            data-orientation="${item.orientation}"
            style="--img-aspect: ${item.width} / ${item.height}; --img-pos: ${item.objectPosition || "center center"};"
          >
        </button>
        <figcaption class="gallery-item__caption">${item.caption}</figcaption>
      </figure>
    `
    )
    .join("");

  initLightbox(items);
}

/* ==========================================================================
   Accessible Lightbox (Esc, Arrow Keys, Focus Trap)
   ========================================================================== */
function initLightbox(items) {
  const modal = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightboxImg");
  const captionEl = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  const triggers = document.querySelectorAll("[data-gallery-index]");

  if (!modal || !imgEl || !captionEl || !closeBtn || !prevBtn || !nextBtn || !items.length) return;

  let currentIndex = 0;
  let lastFocusedEl = null;

  function showSlide(index) {
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    imgEl.width = item.width;
    imgEl.height = item.height;
    captionEl.textContent = `${item.caption} (${currentIndex + 1} / ${items.length})`;
  }

  function openModal(index, triggerEl) {
    lastFocusedEl = triggerEl || document.activeElement;
    showSlide(index);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    imgEl.src = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-gallery-index"));
      openModal(idx, btn);
    });
  });

  closeBtn.addEventListener("click", closeModal);
  prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;

    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      showSlide(currentIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      showSlide(currentIndex + 1);
    } else if (e.key === "Tab") {
      const focusable = [closeBtn, prevBtn, nextBtn];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* ==========================================================================
   Scroll Reveal & Count-Up (Respects prefers-reduced-motion)
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!reveals.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
}

function initCountUp() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.getAttribute("data-count"));
        const suffix = el.getAttribute("data-suffix") || "";
        if (!target) return;

        const duration = 900;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const val = Math.round(eased * target);
          el.textContent = `${val.toLocaleString("en-IN")}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    },
    { threshold: 0.3 }
  );

  counters.forEach((el) => observer.observe(el));
}
