// ===== Brand Pages & Unified All Products Catalog Controller =====
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("catalog-products-grid");
  if (!grid || typeof products === "undefined") return;

  const fixedBrand = grid.dataset.brand || "All";
  let activeBrand = fixedBrand;
  let activeCategory = "All";
  let searchTerm = "";

  const categoryPillsWrap = document.getElementById("category-filter-pills");
  const brandPillsWrap = document.getElementById("brand-filter-pills");
  const searchInput = document.getElementById("catalog-search-input");
  const countEl = document.getElementById("catalog-result-count");

  function renderCategoryPills() {
    if (!categoryPillsWrap) return;
    const baseList = activeBrand === "All" ? products : products.filter((p) => p.brand === activeBrand);
    const categories = ["All", ...new Set(baseList.map((p) => p.category))];

    if (!categories.includes(activeCategory)) activeCategory = "All";

    categoryPillsWrap.innerHTML = categories
      .map(
        (cat) =>
          `<button type="button" class="filter-pill ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">${cat}</button>`
      )
      .join("");

    categoryPillsWrap.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderCategoryPills();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const q = searchTerm.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const matchBrand = activeBrand === "All" || p.brand === activeBrand;
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);
      return matchBrand && matchCat && matchSearch;
    });

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? "" : "s"}`;
    }

    if (!filtered.length) {
      grid.innerHTML = `<div class="info-card" style="grid-column:1/-1;text-align:center;">
        <h3 style="margin:0 0 8px;">No products match your filter</h3>
        <p style="margin:0;color:var(--ink-secondary);">Try clearing your search term or selecting another category.</p>
      </div>`;
      return;
    }

    grid.innerHTML = filtered.map(createProductCardHTML).join("");
    bindProductCardButtons(grid);
  }

  if (brandPillsWrap) {
    brandPillsWrap.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        brandPillsWrap.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeBrand = btn.dataset.brand;
        activeCategory = "All";
        renderCategoryPills();
        renderProducts();
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchTerm = searchInput.value;
      renderProducts();
    });
  }

  // Check URL params (?brand=Cybernetyx)
  const params = new URLSearchParams(window.location.search);
  const paramBrand = params.get("brand");
  if (fixedBrand === "All" && paramBrand && brandPillsWrap) {
    const matchBtn = brandPillsWrap.querySelector(`[data-brand="${paramBrand}"]`);
    if (matchBtn) matchBtn.click();
    else {
      renderCategoryPills();
      renderProducts();
    }
  } else {
    renderCategoryPills();
    renderProducts();
  }
});
