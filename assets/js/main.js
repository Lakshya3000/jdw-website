// ===== Jayash Digital World (JDW) — Shared Interactive Engine =====

document.addEventListener("DOMContentLoaded", () => {
  initStickyHeader();
  initMobileDrawer();
  initGlobalSearch();
  initProductModal();
  initScrollReveal();
  initCounters();
  initFeaturedProducts();
  initSmartSpaceConfigurator();
  initSocialLinks();
});

function initStickyHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 18);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initMobileDrawer() {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return;

  btn.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
}

function initGlobalSearch() {
  const openBtn = document.getElementById("open-search-btn");
  const overlay = document.getElementById("search-overlay");
  const closeBtn = document.getElementById("close-search-btn");
  const input = document.getElementById("global-search-input");
  const resultsBox = document.getElementById("global-search-results");
  if (!openBtn || !overlay || !input || !resultsBox) return;

  const renderSearch = (query) => {
    const q = query.trim().toLowerCase();
    const list = typeof products !== "undefined" ? products : [];
    const matches = q
      ? list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q)
        )
      : list.slice(0, 6);

    if (!matches.length) {
      resultsBox.innerHTML = `<div style="padding:18px;text-align:center;color:var(--ink-muted);">No matching products found for "${query}".</div>`;
      return;
    }

    resultsBox.innerHTML = matches
      .map(
        (p) => `
      <div class="search-result-item" data-product-id="${p.id}">
        <div>
          <div class="search-result-meta">${p.brand} · ${p.category}</div>
          <div style="font-weight:700;color:var(--ink-primary);">${p.name}</div>
        </div>
        <span style="font-size:0.82rem;font-weight:600;color:var(--emerald-accent);">View Specs →</span>
      </div>`
      )
      .join("");

    resultsBox.querySelectorAll(".search-result-item").forEach((el) => {
      el.addEventListener("click", () => {
        closeOverlay();
        openProductModal(el.dataset.productId);
      });
    });
  };

  const openOverlay = () => {
    overlay.classList.add("open");
    renderSearch(input.value);
    setTimeout(() => input.focus(), 80);
  };

  const closeOverlay = () => {
    overlay.classList.remove("open");
  };

  openBtn.addEventListener("click", openOverlay);
  if (closeBtn) closeBtn.addEventListener("click", closeOverlay);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeOverlay();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeOverlay();
  });
  input.addEventListener("input", () => renderSearch(input.value));
}

/* ================= Product Card Renderer & Modal ================= */
function createProductCardHTML(p) {
  const specsHtml = (p.highlights || [])
    .map((h) => `<span class="spec-chip">${h}</span>`)
    .join("");
  const enquireUrl = `contact.html?brand=${encodeURIComponent(p.brand)}&product=${encodeURIComponent(p.name)}`;

  return `
    <article class="product-card reveal visible">
      <div class="product-media">
        <span class="product-brand-pill">${p.brand}</span>
        ${getProductSvg(p.visualType, p.accent)}
      </div>
      <div class="product-body">
        <div class="product-cat">${p.category}</div>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-desc">${p.shortDescription}</p>
        <div class="product-specs-mini">${specsHtml}</div>
        <div class="product-card-actions">
          <button type="button" class="btn btn-outline-dark btn-sm js-view-specs" data-id="${p.id}">View Specs</button>
          <a href="${enquireUrl}" class="btn btn-primary btn-sm">Enquire Now</a>
        </div>
      </div>
    </article>`;
}

function bindProductCardButtons(scope) {
  (scope || document).querySelectorAll(".js-view-specs").forEach((btn) => {
    btn.addEventListener("click", () => openProductModal(btn.dataset.id));
  });
}

function initProductModal() {
  const modal = document.getElementById("product-modal");
  const closeBtn = document.getElementById("close-product-modal");
  if (!modal) return;

  const close = () => modal.classList.remove("open");
  if (closeBtn) closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function openProductModal(productId) {
  const modal = document.getElementById("product-modal");
  const body = document.getElementById("product-modal-body");
  const titleEl = document.getElementById("product-modal-title");
  if (!modal || !body || typeof products === "undefined") return;

  const p = products.find((item) => item.id === productId);
  if (!p) return;

  titleEl.textContent = p.name;
  const rows = Object.entries(p.specs)
    .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
    .join("");
  const enquireUrl = `contact.html?brand=${encodeURIComponent(p.brand)}&product=${encodeURIComponent(p.name)}`;

  body.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:22px;align-items:center;margin-bottom:20px;">
      <div class="product-media" style="border-radius:14px;height:190px;">
        <span class="product-brand-pill">${p.brand}</span>
        ${getProductSvg(p.visualType, p.accent)}
      </div>
      <div>
        <div class="product-cat">${p.brand} · ${p.category}</div>
        <p style="margin:6px 0 14px;color:var(--ink-secondary);font-size:0.95rem;">${p.description}</p>
        <div class="product-specs-mini">${(p.highlights || []).map((h) => `<span class="spec-chip">${h}</span>`).join("")}</div>
      </div>
    </div>
    <h4 style="margin:0 0 8px;color:var(--ink-primary);">Technical Specifications</h4>
    <table class="spec-table"><tbody>${rows}</tbody></table>
    <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:22px;justify-content:flex-end;">
      <button type="button" class="btn btn-outline-dark btn-sm" id="download-spec-btn">Download Spec Sheet (.txt)</button>
      <a href="${enquireUrl}" class="btn btn-primary btn-sm">Request Official Quote</a>
    </div>
  `;

  const dlBtn = document.getElementById("download-spec-btn");
  if (dlBtn) {
    dlBtn.addEventListener("click", () => {
      const lines = [
        `JAYASH DIGITAL WORLD (JDW) — PRODUCT SPECIFICATION SHEET`,
        `=========================================================`,
        `Product: ${p.name}`,
        `Brand: ${p.brand}`,
        `Category: ${p.category}`,
        ``,
        `Overview:`,
        p.description,
        ``,
        `Technical Specifications:`,
        ...Object.entries(p.specs).map(([k, v]) => `- ${k}: ${v}`),
        ``,
        `Contact Jayash Digital World:`,
        `Phone: +91 6299540144 | Email: jayashdigitalworld@gmail.com`,
        `Address: Ashiyana Digha Path, Ramnagri More, Near Sharon's Public School, Patna, Bihar`,
        `GSTIN: 10HVMPK1683M1Z6`
      ].join("\n");

      const blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${p.id}-specifications.txt`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  modal.classList.add("open");
}

function initFeaturedProducts() {
  const container = document.getElementById("featured-products-grid");
  if (!container || typeof products === "undefined") return;
  const featured = products.filter((p) => p.featured).slice(0, 4);
  container.innerHTML = featured.map(createProductCardHTML).join("");
  bindProductCardButtons(container);
}

/* ================= Interactive Smart Space Configurator (Home) ================= */
function initSmartSpaceConfigurator() {
  const hotspots = document.querySelectorAll(".hotspot-btn");
  const titleEl = document.getElementById("space-spot-title");
  const badgeEl = document.getElementById("space-spot-badge");
  const descEl = document.getElementById("space-spot-desc");
  const linkEl = document.getElementById("space-spot-link");
  if (!hotspots.length || !titleEl) return;

  const spotData = {
    panel: {
      badge: "Cybernetyx / MAXHUB",
      title: "4K Interactive Flat Panel (65\" / 75\" / 86\")",
      desc: "Zero-lag optical/infrared touch display with built-in AI teaching tools, 4-way wireless casting, and dual Android + OPS Windows capability.",
      href: "cybernetyx.html"
    },
    camera: {
      badge: "MAXHUB / Cybernetyx",
      title: "4K AI Auto-Framing Video Bar",
      desc: "120° ultra-wide optics with intelligent speaker tracking and 8-meter beamforming microphones for crystal-clear hybrid classrooms and meetings.",
      href: "maxhub.html"
    },
    signage: {
      badge: "LG Business Solutions",
      title: "500-Nit UHD Commercial Digital Signage",
      desc: "24/7 rated anti-glare webOS signage for campus announcements, corporate reception branding, and real-time schedules.",
      href: "lg.html"
    }
  };

  hotspots.forEach((btn) => {
    btn.addEventListener("click", () => {
      hotspots.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const info = spotData[btn.dataset.spot];
      if (!info) return;
      badgeEl.textContent = info.badge;
      titleEl.textContent = info.title;
      descEl.textContent = info.desc;
      linkEl.href = info.href;
    });
  });
}

function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => obs.observe(el));
}

function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.counter, 10);
        const suffix = el.dataset.suffix || "";
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            el.textContent = target + suffix;
            clearInterval(timer);
          } else {
            el.textContent = current + suffix;
          }
        }, 28);
        obs.unobserve(el);
      });
    },
    { threshold: 0.3 }
  );
  counters.forEach((c) => obs.observe(c));
}

function initSocialLinks() {
  if (typeof socialLinks === "undefined") return;
  document.querySelectorAll("[data-social]").forEach((a) => {
    const key = a.dataset.social;
    if (socialLinks[key]) a.href = socialLinks[key];
  });
}
