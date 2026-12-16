import { siteData } from "./data/siteData.js";

const { meta, navigation, pages, products } = siteData;
const home = pages.home;

// Simple in-memory Bulk Cart state
const state = {
  cart: [],
};

function applyMeta() {
  document.title = meta.title;
  const desc = document.getElementById("doc-description");
  const kw = document.getElementById("doc-keywords");
  const author = document.getElementById("doc-author");
  const favicon = document.getElementById("doc-favicon");
  if (desc) desc.content = meta.description;
  if (kw) kw.content = meta.keywords;
  if (author) author.content = meta.author;
  if (favicon) favicon.href = meta.favicon.localPath;
}

function imgTag(localPath, sourceUrl, alt, className = "") {
  return `<img src="${localPath}" alt="${alt}" class="${className}" onerror="if(this.dataset.fb!=='1'){this.dataset.fb='1';this.src='${sourceUrl}';}" />`;
}

function getCurrentPath() {
  return window.location.pathname || "/";
}

function navigate(path) {
  if (path.startsWith("http") || path.startsWith("mailto:") || path.startsWith("tel:")) {
    window.open(path, "_blank", "noopener");
    return;
  }
  if (getCurrentPath() !== path) {
    window.history.pushState({}, "", path);
  }
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHeader(currentPath) {
  const topIcons = {
    phone: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    "message-circle": `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`,
    "file-text": `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    truck: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
  };

  return `
    <div class="top-bar">
      <div class="container top-bar-inner">
        <div class="top-bar-links">
          ${navigation.topBar
            .map(
              (item) =>
                `<a href="${item.href}" class="top-bar-link">${topIcons[item.icon] || ""}<span>${item.label}</span></a>`
            )
            .join("")}
        </div>
      </div>
    </div>

    <header class="site-header">
      <div class="container header-main">
        <div class="header-left">
          <a href="${navigation.logo.href}" class="brand-logo">
            ${imgTag(navigation.logo.localPath, navigation.logo.sourceUrl, navigation.logo.alt)}
            <div class="brand-logo-text">
              <span class="brand-logo-title">${meta.siteName}</span>
              <span class="brand-logo-sub">Medical &amp; Diagnostic B2B Procurement</span>
            </div>
          </a>

          <div class="categories-dropdown" id="categoriesDropdown">
            <button type="button" class="categories-btn" id="categoriesBtn" aria-expanded="false">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
              <span>All Categories</span>
              <span aria-hidden="true">▾</span>
            </button>
            <div class="categories-menu" role="menu">
              ${navigation.categoriesDropdown
                .map(
                  (cat) => `
                  <a href="${cat.href}" class="category-menu-item" role="menuitem">
                    <div class="category-menu-title">${cat.label}</div>
                    <div class="category-menu-desc">${cat.description}</div>
                  </a>
                `
                )
                .join("")}
            </div>
          </div>
        </div>

        <form class="header-search" id="headerSearchForm">
          <input type="text" id="headerSearchInput" placeholder="Search products, brands, SKUs..." />
          <button type="submit" aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
        </form>

        <div class="header-actions">
          <a href="/login" class="btn btn-outline">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span>Login</span>
          </a>
          <a href="/cart" class="btn btn-outline">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span>${state.cart.length > 0 ? `Bulk Cart (${state.cart.length})` : "Bulk Cart"}</span>
          </a>
        </div>

        <div class="mobile-actions">
          <a href="/shop" class="icon-btn" aria-label="Search products">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </a>
          <a href="/cart" class="icon-btn" aria-label="Bulk Cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          </a>
          <button type="button" class="icon-btn icon-btn-navy" id="mobileMenuOpen" aria-label="Open menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
        </div>
      </div>

      <nav class="nav-bar" aria-label="Main navigation">
        <div class="container nav-bar-inner">
          <div class="main-nav">
            ${navigation.mainNav
              .map(
                (item) =>
                  `<a href="${item.href}" class="main-nav-link ${
                    currentPath === item.href ? "active" : ""
                  }">${item.label}</a>`
              )
              .join("")}
          </div>
          <a href="/register" class="btn btn-outline" style="padding:0.4rem 0.9rem;font-size:0.8rem;border-color:var(--primary-blue);color:var(--brand-navy);">Create Business Account</a>
        </div>
      </nav>
    </header>

    <div class="mobile-drawer-backdrop" id="mobileBackdrop"></div>
    <aside class="mobile-drawer" id="mobileDrawer" aria-label="Mobile navigation">
      <div class="mobile-drawer-header">
        <strong>${meta.siteName}</strong>
        <button type="button" id="mobileMenuClose" aria-label="Close menu">✕</button>
      </div>
      <div class="mobile-nav-list">
        ${navigation.mainNav
          .map((item) => `<a href="${item.href}" class="mobile-nav-link">${item.label}</a>`)
          .join("")}
      </div>
      <hr style="border:none;border-top:1px solid var(--border-color);" />
      <div class="mobile-nav-list">
        ${navigation.headerActions
          .map((act) => `<a href="${act.href}" class="mobile-nav-link">${act.label}</a>`)
          .join("")}
      </div>
    </aside>
  `;
}

function renderProductCard(p, shopVariant = false) {
  const check = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" style="flex-shrink:0;"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`;
  return `
    <article class="product-card">
      <div class="product-card-top">
        <span class="product-pill-badge">MOQ: 1 Pack</span>
        <span class="product-pill-badge">Quote Required</span>
      </div>
      <div class="product-img-wrap" style="border-bottom:none;">
        ${imgTag(p.localImage, p.sourceUrl, p.title)}
      </div>
      <div class="product-body" style="border-top:1px solid var(--border-color);">
        <div class="product-meta-row">
          <span class="product-brand">${p.brand}</span>
          <span class="product-sku" style="margin:0;">SKU: ${p.sku}</span>
        </div>
        <h3 class="product-title">${p.title}</h3>
        <div style="font-size:0.75rem;color:var(--text-secondary);margin:0.35rem 0 0.75rem;">
          Pack Size: <strong>Pack details to be confirmed</strong>
        </div>
        <div style="font-size:0.65rem;font-weight:700;color:var(--text-secondary);letter-spacing:0.04em;text-transform:uppercase;">B2B PROCUREMENT</div>
        <div class="product-price" style="margin-bottom:0.65rem;">${p.priceText}</div>
        ${
          shopVariant
            ? `<div class="product-actions" style="flex-direction:row;align-items:center;justify-content:space-between;gap:0.5rem;">
                 <a href="/request-quote" style="font-size:0.85rem;font-weight:700;color:var(--brand-navy);">Request quote</a>
                 <a href="${p.href}" class="btn btn-navy" style="padding:0.45rem 0.85rem;font-size:0.8rem;">View Product</a>
               </div>`
            : `<ul class="product-notes">
                 <li style="display:flex;align-items:center;gap:0.4rem;">${check}<span>${p.availability}</span></li>
                 <li style="display:flex;align-items:center;gap:0.4rem;">${check}<span>${p.freightNote}</span></li>
                 <li style="display:flex;align-items:center;gap:0.4rem;">${check}<span>${p.specNote}</span></li>
               </ul>
               <div class="product-actions">
                 <a href="/request-quote" class="btn btn-navy">${p.primaryCta}</a>
                 <a href="${p.href}" style="text-align:center;font-size:0.82rem;font-weight:600;color:var(--brand-navy);padding:0.35rem 0;">${p.secondaryCta} →</a>
               </div>`
        }
      </div>
    </article>
  `;
}

function renderHome() {
  const h = home.hero;
  const s = home.procurementSteps;
  const c = home.categoriesSection;
  const f = home.featuredProductsSection;
  const b = home.brandsSection;
  const bulk = home.bulkPoCta;
  const corp = home.corporateInfo;

  return `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <div class="hero-badge">${h.badge}</div>
          <h1 class="hero-title">${h.heading}</h1>
          <p class="hero-subtitle">${h.subtitle}</p>
          <div class="hero-ctas">
            <a href="${h.ctas[0].href}" class="btn btn-primary" style="background:linear-gradient(90deg,#1677c8,#0d9488);">${h.ctas[0].label} →</a>
            <a href="${h.ctas[1].href}" class="btn btn-outline">${h.ctas[1].label}</a>
          </div>
          <div style="margin-bottom:0.5rem;">
            <a href="${h.ctas[2].href}" style="font-size:0.85rem;font-weight:600;color:var(--primary-blue);">${h.ctas[2].label} ↗</a>
          </div>
          <div class="hero-highlights">
            ${h.highlights
              .map(
                (item) => `
                <div class="hero-highlight-item">
                  <span class="hero-highlight-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>
                  </span>
                  <div>
                    <div class="hero-highlight-title">${item.title}</div>
                    <div class="hero-highlight-sub">${item.subtitle}</div>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
        </div>

        <div class="hero-showcase">
          <span class="showcase-float-pill" style="top:0;left:12px;">${h.pills[0]}</span>
          <span class="showcase-float-pill" style="top:38%;right:-8px;">${h.pills[1]}</span>
          <span class="showcase-float-pill" style="bottom:0;left:18%;">${h.pills[2]}</span>
          <span class="showcase-float-pill" style="bottom:6px;right:10px;">${h.pills[3]}</span>
          <div class="showcase-grid">
            ${h.showcaseCards
              .map(
                (card) => `
                <div class="showcase-card">
                  ${imgTag(card.localImage, card.sourceUrl, card.title, "showcase-card-img")}
                  <div class="showcase-card-body">
                    <div class="showcase-card-tag">${card.tag}</div>
                    <div class="showcase-card-title">${card.title}</div>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header-center">
          <div class="eyebrow-pill">${s.eyebrow}</div>
          <h2 class="section-title">${s.heading}</h2>
          <p class="section-subtitle">${s.subtitle}</p>
        </div>
        <div class="steps-grid">
          ${s.steps
            .map(
              (step) => `
              <div class="step-card">
                <div class="step-number-plain">${step.number}</div>
                <h3 class="step-title">${step.title}</h3>
                <p class="step-desc">${step.description}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section section-white">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">${c.heading}</h2>
            <p class="section-subtitle">${c.subtitle}</p>
          </div>
          <a href="${c.ctaHref}" class="btn btn-outline" style="background:#f0fdfa;border-color:#b8e3e0;color:#0f766e;">${c.ctaLabel} ›</a>
        </div>
        <div class="categories-grid">
          ${c.items
            .map((item, idx) => {
              const colors = ["#0d9488", "#4f46e5", "#0284c7"];
              return `
              <a href="${item.href}" class="category-card">
                <div class="category-card-row">
                  <span class="category-icon-box" style="background:${colors[idx % colors.length]};">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                  </span>
                  <div style="flex:1;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <div class="category-count">${item.countLabel}</div>
                      <span style="color:var(--text-secondary);">→</span>
                    </div>
                    <h3 class="category-title">${item.title}</h3>
                    <p class="category-desc">${item.description}</p>
                  </div>
                </div>
              </a>
            `;
            })
            .join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">${f.heading}</h2>
            <p class="section-subtitle">${f.subtitle}</p>
          </div>
          <a href="${f.ctaHref}" class="btn btn-outline">${f.ctaLabel}</a>
        </div>
        <div class="products-grid">
          ${products.filter((p) => p.featured).map(renderProductCard).join("")}
        </div>
      </div>
    </section>

    <section class="section section-white">
      <div class="container">
        <div class="section-header-center">
          <div class="eyebrow">${b.heading}</div>
          <p class="section-subtitle">${b.subtitle}</p>
        </div>
        <div class="brands-grid">
          ${b.items
            .slice(0, 5)
            .map(
              (brand) => `
              <a href="${brand.href}" class="brand-card">
                ${imgTag(brand.localLogo, brand.sourceUrl, brand.name)}
              </a>
            `
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container" style="display:flex;flex-direction:column;gap:2rem;">
        <div class="bulk-cta">
          <div class="bulk-cta-content">
            <div class="eyebrow">${bulk.eyebrow}</div>
            <h2>${bulk.heading}</h2>
            <p>${bulk.description}</p>
          </div>
          <div class="bulk-cta-actions">
            <a href="${bulk.ctas[0].href}" class="btn btn-primary" style="background:#2dd4bf;color:#0f172a;">${bulk.ctas[0].label} →</a>
            <a href="${bulk.ctas[1].href}" class="btn btn-ghost-light">${bulk.ctas[1].label}</a>
          </div>
        </div>

        <div class="corporate-box">
          <div>
            <div class="corporate-title">${corp.companyLine}</div>
            <div class="corporate-address">${corp.registeredAddress}</div>
          </div>
          <div class="bulk-cta-actions">
            ${corp.ctas
              .map((cta, i) => {
                const cls = i === 0 ? "btn btn-outline" : "btn btn-navy";
                return `<a href="${cta.href}" class="${cls}">${cta.label}</a>`;
              })
              .join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderShop(filterBrand = "All Brands", filterCategory = "All Categories") {
  const s = pages.shop;
  const initialFiltered = products.filter((p) => {
    const matchB =
      filterBrand === "All Brands" ||
      p.brand.toLowerCase().includes(filterBrand.toLowerCase());
    const matchC =
      filterCategory === "All Categories" ||
      p.category === filterCategory;
    return matchB && matchC;
  });

  return `
    <section class="section" style="padding-top:2rem;">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span>›</span>
          <span>B2B Shop Catalogue</span>
        </nav>

        <div class="section-header">
          <div>
            <h1 class="section-title">${s.heading}</h1>
            <p class="section-subtitle">${s.subtitle}</p>
          </div>
          <a href="${s.ctaHref}" class="btn btn-outline" style="background:#f0fdfa;border-color:#b8e3e0;color:#0f766e;">${s.ctaLabel}</a>
        </div>

        <div class="shop-layout">
          <aside class="shop-sidebar">
            <strong style="font-size:0.95rem;color:var(--brand-navy);">Filter Catalogue</strong>
            <div>
              <div style="font-size:0.75rem;font-weight:700;margin-bottom:0.35rem;">Search SKU / Keyword</div>
              <input id="shopSearch" type="text" placeholder="${s.searchPlaceholder}" style="width:100%;padding:0.55rem 0.75rem;border:1px solid var(--border-color);border-radius:var(--radius-md);" />
            </div>
            <div>
              <div style="font-size:0.75rem;font-weight:700;margin-bottom:0.35rem;">Category</div>
              <select id="shopCategory" style="width:100%;padding:0.55rem 0.75rem;border:1px solid var(--border-color);border-radius:var(--radius-md);">
                <option value="All Categories">All Categories (3)</option>
                <option value="testing-kits-reagents" ${filterCategory === "testing-kits-reagents" ? "selected" : ""}>Testing Kits & Reagents (15)</option>
                <option value="diagnostic-products" ${filterCategory === "diagnostic-products" ? "selected" : ""}>Diagnostic Products (3)</option>
                <option value="laboratory-supplies" ${filterCategory === "laboratory-supplies" ? "selected" : ""}>Laboratory Supplies (2)</option>
              </select>
            </div>
            <div>
              <div style="font-size:0.75rem;font-weight:700;margin-bottom:0.35rem;">Brand / Manufacturer</div>
              <select id="shopBrand" style="width:100%;padding:0.55rem 0.75rem;border:1px solid var(--border-color);border-radius:var(--radius-md);">
                ${s.brands
                  .map(
                    (b) =>
                      `<option value="${b}" ${b.toLowerCase() === filterBrand.toLowerCase() ? "selected" : ""}>${b}</option>`
                  )
                  .join("")}
              </select>
            </div>
            <div>
              <div style="font-size:0.75rem;font-weight:700;margin-bottom:0.35rem;">Starting Price (₹)</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
                <input type="number" placeholder="Min ₹" style="width:100%;padding:0.45rem;border:1px solid var(--border-color);border-radius:var(--radius-md);" />
                <input type="number" placeholder="Max ₹" style="width:100%;padding:0.45rem;border:1px solid var(--border-color);border-radius:var(--radius-md);" />
              </div>
            </div>
            <label style="display:flex;align-items:center;gap:0.5rem;font-size:0.8rem;color:var(--text-secondary);">
              <input type="checkbox" />
              <span>In-Stock Items Only</span>
            </label>
          </aside>

          <div>
            <div class="corporate-box" style="padding:0.75rem 1rem;margin-bottom:1.25rem;">
              <span id="shopCount" style="font-size:0.85rem;color:var(--text-secondary);">Showing <strong>${initialFiltered.length}</strong> Products</span>
              <div style="display:flex;align-items:center;gap:0.5rem;">
                <span style="font-size:0.8rem;color:var(--text-secondary);">Sort By:</span>
                <select id="shopSort" style="padding:0.4rem 0.65rem;border:1px solid var(--border-color);border-radius:var(--radius-md);font-size:0.8rem;">
                  ${s.sortOptions.map((o) => `<option>${o}</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="shop-grid-3" id="shopGrid">
              ${initialFiltered.map((p) => renderProductCard(p, true)).join("")}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAbout() {
  const a = pages.about;
  return `
    <section class="hero" style="padding:2.5rem 0 3.5rem;">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span>›</span>
          <span>About Us</span>
        </nav>
        <div class="hero-grid">
          <div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.9rem;">
              ${a.pills.map((p) => `<span class="hero-pill">${p}</span>`).join("")}
            </div>
            <div class="eyebrow">${a.eyebrow}</div>
            <h1 class="hero-title">${a.heading}</h1>
            <p class="hero-subtitle">${a.subtitle}</p>
            <div class="hero-ctas">
              <a href="${a.ctas[0].href}" class="btn btn-primary" style="background:linear-gradient(90deg,#1677c8,#0d9488);">${a.ctas[0].label}</a>
              <a href="${a.ctas[1].href}" class="btn btn-outline">${a.ctas[1].label}</a>
            </div>
            <div class="hero-highlights">
              ${a.stats
                .map(
                  (st) => `
                  <div>
                    <div class="hero-highlight-title" style="font-size:1.25rem;">${st.value}</div>
                    <div class="hero-highlight-sub">${st.label}</div>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>

          <div style="display:grid;gap:1rem;">
            ${a.mediaCards
              .map(
                (m) => `
                <div class="showcase-card">
                  ${imgTag(m.localImage, m.sourceUrl, m.title, "showcase-card-img")}
                  <div class="showcase-card-body">
                    <div class="showcase-card-title">${m.title}</div>
                    <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.2rem;">${m.subtitle}</div>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>

    <section class="section section-white">
      <div class="container two-col-grid">
        <div>
          <div class="eyebrow-pill">${a.storyEyebrow}</div>
          <h2 class="section-title">${a.storyHeading}</h2>
          <p class="section-subtitle" style="margin:0.75rem 0 1rem;">${a.storyBody}</p>
          <ul style="list-style:none;display:flex;flex-direction:column;gap:0.5rem;font-size:0.9rem;">
            ${a.storyBullets.map((b) => `<li>• ${b}</li>`).join("")}
          </ul>
        </div>
        <div class="step-card">
          <div class="eyebrow">${a.videoEyebrow}</div>
          <h3 class="step-title">${a.videoHeading}</h3>
          <p class="step-desc">Inside Patel Associates company video (${a.videoDuration})</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="eyebrow-pill">${a.guidesEyebrow}</div>
        <h2 class="section-title" style="margin-bottom:1.5rem;">${a.guidesHeading}</h2>
        <div class="categories-grid">
          ${a.guides
            .map(
              (g) => `
              <div class="step-card">
                <h3 class="step-title">${g.title}</h3>
                <p class="step-desc">${g.description}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section section-white">
      <div class="container">
        <div class="eyebrow-pill">${a.identityEyebrow}</div>
        <h2 class="section-title" style="margin-bottom:1.5rem;">${a.identityHeading}</h2>
        <div class="corporate-box" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;">
          ${a.identityDetails
            .map(
              (d) => `
              <div>
                <div style="font-size:0.72rem;color:var(--text-secondary);font-weight:700;">${d.label}</div>
                <div style="font-size:0.9rem;font-weight:600;margin-top:0.2rem;">${d.value}</div>
              </div>
            `
            )
            .join("")}
        </div>
        <div class="bulk-cta" style="margin-top:2rem;">
          <div class="bulk-cta-content">
            <div class="eyebrow">${a.ctaEyebrow}</div>
            <h2>${a.ctaHeading}</h2>
          </div>
          <div class="bulk-cta-actions">
            <a href="${a.bottomCtas[0].href}" class="btn btn-primary" style="background:#2dd4bf;color:#0f172a;">${a.bottomCtas[0].label}</a>
            <a href="${a.bottomCtas[1].href}" class="btn btn-ghost-light">${a.bottomCtas[1].label}</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderFormPage(title, subtitle, fields, submitLabel, extraHtml = "") {
  return `
    <section class="section">
      <div class="container" style="max-width:780px;">
        <h1 class="section-title">${title}</h1>
        <p class="section-subtitle" style="margin-bottom:2rem;">${subtitle}</p>
        ${extraHtml}
        <form class="step-card" id="dynamicForm" style="display:flex;flex-direction:column;gap:1rem;">
          ${fields
            .map((f) => {
              if (f.type === "textarea") {
                return `
                  <label style="display:flex;flex-direction:column;gap:0.35rem;font-size:0.875rem;font-weight:600;">
                    <span>${f.label}</span>
                    <textarea name="${f.name}" rows="4" ${f.required ? "required" : ""} style="padding:0.65rem;border:1px solid var(--border-color);border-radius:var(--radius-md);font-family:inherit;"></textarea>
                  </label>
                `;
              }
              if (f.type === "select") {
                return `
                  <label style="display:flex;flex-direction:column;gap:0.35rem;font-size:0.875rem;font-weight:600;">
                    <span>${f.label}</span>
                    <select name="${f.name}" style="padding:0.65rem;border:1px solid var(--border-color);border-radius:var(--radius-md);font-family:inherit;">
                      ${f.options.map((o) => `<option value="${o}">${o}</option>`).join("")}
                    </select>
                  </label>
                `;
              }
              return `
                <label style="display:flex;flex-direction:column;gap:0.35rem;font-size:0.875rem;font-weight:600;">
                  <span>${f.label}</span>
                  <input type="${f.type}" name="${f.name}" placeholder="${f.placeholder || ""}" ${f.required ? "required" : ""} style="padding:0.65rem;border:1px solid var(--border-color);border-radius:var(--radius-md);font-family:inherit;" />
                </label>
              `;
            })
            .join("")}
          <button type="submit" class="btn btn-primary" style="align-self:flex-start;">${submitLabel}</button>
          <div id="formStatus" style="font-size:0.875rem;color:var(--primary-blue);font-weight:600;"></div>
        </form>
      </div>
    </section>
  `;
}

function renderPolicy(path) {
  const pol = pages.policies[path];
  const checkIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2" style="flex-shrink:0;margin-top:2px;"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`;
  return `
    <section class="section" style="padding-top:2rem;">
      <div class="container" style="max-width:860px;">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span>›</span>
          <span>${pol.title}</span>
        </nav>

        <div class="policy-pill">DISPATCH AND DELIVERY</div>
        <h1 class="section-title" style="font-size:2.1rem;color:var(--brand-navy);margin-bottom:0.75rem;">${pol.title}</h1>
        <p class="section-subtitle" style="margin-bottom:0.75rem;">How we plan dispatch, choose suitable transport and help business customers receive medical supplies safely.</p>
        <p style="font-size:0.8rem;color:var(--text-secondary);">Last updated: ${pol.lastUpdated}</p>

        <div class="policy-highlights">
          <div class="policy-highlight-card">${checkIcon}<span>Shipping matched to product type</span></div>
          <div class="policy-highlight-card">${checkIcon}<span>Special handling quoted clearly</span></div>
          <div class="policy-highlight-card">${checkIcon}<span>Tracking shared when available</span></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:1rem;">
          ${pol.sections
            .map(
              (sec) => `
              <div class="step-card">
                <div class="policy-step-row">
                  <span class="policy-num-badge">${sec.num}</span>
                  <h2 class="step-title" style="margin:0;">${sec.title}</h2>
                </div>
                <p class="step-desc" style="padding-left:2.5rem;">${sec.body}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderProductDetail(slug) {
  const p = products.find((item) => item.href === `/products/${slug}`) || products[0];
  return `
    <section class="section">
      <div class="container">
        <a href="/shop" class="btn btn-outline" style="margin-bottom:1.5rem;">← Back to Catalogue</a>
        <div class="corporate-box" style="align-items:flex-start;">
          <div style="flex:1;min-width:260px;max-width:420px;background:#fff;padding:1rem;border:1px solid var(--border-color);border-radius:var(--radius-xl);">
            ${imgTag(p.localImage, p.sourceUrl, p.title)}
          </div>
          <div style="flex:1.4;min-width:280px;">
            <div class="product-brand">${p.brand}</div>
            <h1 class="section-title" style="margin:0.35rem 0;">${p.title}</h1>
            <div class="product-sku">SKU: ${p.sku}</div>
            <div class="product-price" style="font-size:1.25rem;margin:1rem 0;">${p.priceText}</div>
            <ul class="product-notes" style="font-size:0.9rem;">
              <li>• ${p.availability}</li>
              <li>• ${p.freightNote}</li>
              <li>• ${p.specNote}</li>
            </ul>
            <div class="bulk-cta-actions" style="margin-top:1.5rem;">
              <a href="/request-quote" class="btn btn-primary">${p.primaryCta}</a>
              <button type="button" class="btn btn-outline" id="addToCartBtn" data-sku="${p.sku}">Add to Bulk Cart</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderRoute(path) {
  if (path === "/" || path === "/index.html") return renderHome();
  if (path === "/shop") return renderShop();
  if (path.startsWith("/categories/")) {
    return renderShop("All Brands", path.replace("/categories/", ""));
  }
  if (path === "/brands") {
    const bp = pages.brandsPage;
    return `
      <section class="section" style="padding-top:2rem;">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>›</span>
            <span>Authorized Medical Brands</span>
          </nav>
          <h1 class="section-title" style="color:var(--brand-navy);">${bp.heading}</h1>
          <p class="section-subtitle" style="margin-bottom:2rem;max-width:740px;">${bp.subtitle}</p>

          <div class="categories-grid">
            ${bp.partners
              .map(
                (p) => `
                <div class="step-card" style="display:flex;flex-direction:column;gap:0.75rem;">
                  <div style="display:flex;align-items:center;justify-content:space-between;">
                    <span class="monogram-badge">${p.monogram}</span>
                    <span class="policy-pill" style="margin:0;">Authorized Partner</span>
                  </div>
                  <div>
                    <div class="eyebrow" style="margin-bottom:0.2rem;">${p.category}</div>
                    <h3 class="step-title" style="margin:0;">${p.name}</h3>
                  </div>
                  <p class="step-desc">${p.description}</p>
                  <div style="margin-top:auto;display:flex;align-items:center;justify-content:space-between;padding-top:0.5rem;">
                    <span class="product-pill-badge">${p.count}</span>
                    <a href="${p.href}" class="btn btn-navy" style="padding:0.45rem 0.85rem;font-size:0.8rem;">View Brand Catalogue</a>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }
  if (path.startsWith("/brands/")) {
    const slug = path.replace("/brands/", "");
    const titleName = slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    const matched = products.filter((p) =>
      p.brand.toLowerCase().includes(titleName.toLowerCase())
    );
    const list = matched.length > 0 ? matched : products;
    return `
      <section class="section" style="padding-top:2rem;">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>›</span>
            <a href="/shop">Brands</a>
            <span>›</span>
            <span>${titleName}</span>
          </nav>
          <div class="corporate-box" style="margin-bottom:2rem;">
            <div style="display:flex;align-items:center;gap:1rem;">
              <span class="monogram-badge">${titleName.charAt(0)}</span>
              <div>
                <div class="policy-pill" style="margin-bottom:0.35rem;">Verified Healthcare Manufacturer</div>
                <h1 class="section-title" style="font-size:1.5rem;">${titleName}</h1>
                <p class="section-subtitle" style="margin-top:0.2rem;">Official products distributed by Patel Associates Private Limited.</p>
              </div>
            </div>
          </div>
          <div class="shop-grid-3">
            ${list.map((p) => renderProductCard(p, true)).join("")}
          </div>
        </div>
      </section>
    `;
  }
  if (path.startsWith("/products/")) return renderProductDetail(path.replace("/products/", ""));
  if (path === "/about") return renderAbout();
  if (path === "/contact") {
    const c = pages.contact;
    return `
      <section class="section" style="padding-top:2rem;">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>›</span>
            <span>Contact Us</span>
          </nav>
          <h1 class="section-title" style="color:var(--brand-navy);">${c.heading}</h1>
          <p class="section-subtitle" style="margin-bottom:2rem;">${c.subtitle}</p>
          <div class="two-col-grid">
            <div class="step-card">
              <h2 class="step-title" style="margin-bottom:0.75rem;">${c.officeHeading}</h2>
              <p style="font-weight:700;color:var(--brand-navy);margin-bottom:0.5rem;">PATEL ASSOCIATES PRIVATE LIMITED</p>
              ${c.officeDetails
                .map(
                  (d) =>
                    `<p class="step-desc" style="margin-top:0.45rem;"><strong>${d.label}:</strong> ${
                      d.href ? `<a href="${d.href}" style="color:var(--primary-blue);">${d.value}</a>` : d.value
                    }</p>`
                )
                .join("")}
            </div>
            <form class="step-card" id="dynamicForm" style="display:flex;flex-direction:column;gap:1rem;">
              <h2 class="step-title">${c.formHeading}</h2>
              ${c.formFields
                .map((f) =>
                  f.type === "textarea"
                    ? `<label style="display:flex;flex-direction:column;gap:0.35rem;font-size:0.875rem;font-weight:600;"><span>${f.label}</span><textarea name="${f.name}" rows="4" required style="padding:0.65rem;border:1px solid var(--border-color);border-radius:var(--radius-md);font-family:inherit;"></textarea></label>`
                    : `<label style="display:flex;flex-direction:column;gap:0.35rem;font-size:0.875rem;font-weight:600;"><span>${f.label}</span><input type="${f.type}" name="${f.name}" required style="padding:0.65rem;border:1px solid var(--border-color);border-radius:var(--radius-md);font-family:inherit;" /></label>`
                )
                .join("")}
              <button type="submit" class="btn btn-primary" style="align-self:flex-start;">${c.submitLabel}</button>
              <div id="formStatus" style="font-size:0.875rem;color:var(--primary-blue);font-weight:600;"></div>
            </form>
          </div>
        </div>
      </section>
    `;
  }
  if (path === "/request-quote") {
    const q = pages.requestQuote;
    return renderFormPage(q.heading, q.subtitle, q.formFields, q.submitLabel);
  }
  if (path === "/upload-purchase-order") {
    const u = pages.uploadPurchaseOrder;
    return renderFormPage(u.heading, u.subtitle, u.formFields, u.submitLabel);
  }
  if (path === "/track-order") {
    const t = pages.trackOrder;
    return renderFormPage(t.heading, t.subtitle, t.formFields, t.submitLabel);
  }
  if (path === "/bulk-order") {
    const b = pages.bulkOrder;
    return `
      <section class="section" style="padding-top:2rem;">
        <div class="container" style="max-width:960px;">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>›</span>
            <span>Bulk Quick Order</span>
          </nav>
          <div class="section-header">
            <div>
              <h1 class="section-title" style="color:var(--brand-navy);">${b.heading}</h1>
              <p class="section-subtitle">${b.subtitle}</p>
            </div>
            <button type="button" class="btn btn-outline">${b.sampleCta}</button>
          </div>

          <div class="step-card" style="margin-bottom:1.5rem;">
            <h3 class="step-title">${b.uploadHeading}</h3>
            <p class="step-desc" style="margin-bottom:1rem;">${b.uploadDesc}</p>
            <button type="button" class="btn btn-primary">${b.uploadCta}</button>
          </div>

          <div class="step-card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.5rem;">
              <h2 class="step-title" style="margin:0;">${b.tableHeading}</h2>
              <button type="button" class="btn btn-outline" id="addSkuRowBtn">${b.addRowLabel}</button>
            </div>
            <table class="sku-table" id="skuTable">
              <thead>
                <tr>
                  <th>#</th>
                  <th>SKU</th>
                  <th>Quantity</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td><input type="text" value="JDM-GLV-001" placeholder="Enter SKU (e.g. JDM-GLV-001, JDM-SYR-012)" style="width:100%;padding:0.45rem;border:1px solid var(--border-color);border-radius:var(--radius-md);" /></td>
                  <td><input type="number" min="1" value="10" style="width:90px;padding:0.45rem;border:1px solid var(--border-color);border-radius:var(--radius-md);" /></td>
                  <td><button type="button" class="btn btn-outline remove-sku-row" style="padding:0.35rem 0.6rem;">✕</button></td>
                </tr>
                <tr>
                  <td>2</td>
                  <td><input type="text" value="JDM-SYR-012" placeholder="Enter SKU (e.g. JDM-GLV-001, JDM-SYR-012)" style="width:100%;padding:0.45rem;border:1px solid var(--border-color);border-radius:var(--radius-md);" /></td>
                  <td><input type="number" min="1" value="5" style="width:90px;padding:0.45rem;border:1px solid var(--border-color);border-radius:var(--radius-md);" /></td>
                  <td><button type="button" class="btn btn-outline remove-sku-row" style="padding:0.35rem 0.6rem;">✕</button></td>
                </tr>
                <tr>
                  <td>3</td>
                  <td><input type="text" value="" placeholder="Enter SKU (e.g. JDM-GLV-001, JDM-SYR-012)" style="width:100%;padding:0.45rem;border:1px solid var(--border-color);border-radius:var(--radius-md);" /></td>
                  <td><input type="number" min="1" value="1" style="width:90px;padding:0.45rem;border:1px solid var(--border-color);border-radius:var(--radius-md);" /></td>
                  <td><button type="button" class="btn btn-outline remove-sku-row" style="padding:0.35rem 0.6rem;">✕</button></td>
                </tr>
              </tbody>
            </table>
            <button type="button" class="btn btn-navy" id="bulkAddCartBtn">${b.submitLabel}</button>
          </div>
        </div>
      </section>
    `;
  }
  if (pages.policies[path]) return renderPolicy(path);

  if (path === "/cart") {
    return `
      <section class="section">
        <div class="container" style="max-width:860px;">
          <h1 class="section-title">Bulk Cart</h1>
          <p class="section-subtitle" style="margin-bottom:1.5rem;">Items added for institutional quotation or bulk order.</p>
          <div class="step-card">
            ${
              state.cart.length === 0
                ? `<p class="step-desc">Your Bulk Cart is currently empty. Browse <a href="/shop" style="color:var(--primary-blue);font-weight:600;">Products</a> to add items.</p>`
                : `<ul style="list-style:none;display:flex;flex-direction:column;gap:0.5rem;">${state.cart
                    .map((sku) => `<li><strong>${sku}</strong></li>`)
                    .join("")}</ul>
                   <div style="margin-top:1.25rem;"><a href="/request-quote" class="btn btn-primary">Request Official Quote for Cart</a></div>`
            }
          </div>
        </div>
      </section>
    `;
  }

  if (path === "/login") {
    return renderFormPage(
      "Business Login",
      "Sign in to your registered Patel Associates B2B account.",
      [
        { name: "email", label: "Official Email *", type: "email", required: true },
        { name: "password", label: "Password *", type: "password", required: true },
      ],
      "Login to B2B Portal"
    );
  }

  if (path === "/register") {
    return renderFormPage(
      "Create Business Account",
      "Register your hospital, pathology lab, or clinic for wholesale B2B pricing & GST invoices.",
      [
        { name: "organisation", label: "Healthcare Organisation Name *", type: "text", required: true },
        { name: "gstin", label: "GSTIN Number *", type: "text", required: true },
        { name: "email", label: "Official Email *", type: "email", required: true },
        { name: "mobile", label: "Mobile Number *", type: "tel", required: true },
      ],
      "Create Business Account"
    );
  }

  if (path === "/account/tickets") {
    return renderFormPage(
      "Customer Support",
      "Raise a support ticket with our Jabalpur B2B support team.",
      [
        { name: "orderNumber", label: "Order / Invoice Number", type: "text", required: false },
        { name: "email", label: "Registered Email *", type: "email", required: true },
        { name: "issue", label: "Describe your issue *", type: "textarea", required: true },
      ],
      "Submit Support Ticket"
    );
  }

  return `
    <section class="section">
      <div class="container" style="text-align:center;">
        <h1 class="section-title">Page: ${path}</h1>
        <p class="section-subtitle" style="margin:0.75rem 0 1.5rem;">This B2B portal route is ready.</p>
        <a href="/" class="btn btn-primary">Return Home</a>
      </div>
    </section>
  `;
}

function bindEvents() {
  const dropdown = document.getElementById("categoriesDropdown");
  const btn = document.getElementById("categoriesBtn");
  if (dropdown && btn) {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dropdown.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
    document.addEventListener("click", () => {
      dropdown.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  }

  const openBtn = document.getElementById("mobileMenuOpen");
  const closeBtn = document.getElementById("mobileMenuClose");
  const drawer = document.getElementById("mobileDrawer");
  const backdrop = document.getElementById("mobileBackdrop");

  const toggleDrawer = (open) => {
    drawer?.classList.toggle("open", open);
    backdrop?.classList.toggle("open", open);
  };

  openBtn?.addEventListener("click", () => toggleDrawer(true));
  closeBtn?.addEventListener("click", () => toggleDrawer(false));
  backdrop?.addEventListener("click", () => toggleDrawer(false));

  // Intercept internal link clicks for client-side routing
  document.querySelectorAll("a[href]").forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }
      e.preventDefault();
      toggleDrawer(false);
      navigate(href);
    });
  });

  // Header search form
  const headerSearchForm = document.getElementById("headerSearchForm");
  const headerSearchInput = document.getElementById("headerSearchInput");
  if (headerSearchForm && headerSearchInput) {
    headerSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      navigate("/shop");
      setTimeout(() => {
        const shopSearch = document.getElementById("shopSearch");
        if (shopSearch) {
          shopSearch.value = headerSearchInput.value;
          shopSearch.dispatchEvent(new Event("input"));
        }
      }, 50);
    });
  }

  // Shop search, category & brand filter
  const searchInput = document.getElementById("shopSearch");
  const catSelect = document.getElementById("shopCategory");
  const brandSelect = document.getElementById("shopBrand");
  const shopGrid = document.getElementById("shopGrid");
  const shopCount = document.getElementById("shopCount");
  if (searchInput && brandSelect && shopGrid) {
    const filterProducts = () => {
      const q = searchInput.value.toLowerCase();
      const c = catSelect ? catSelect.value : "All Categories";
      const b = brandSelect.value.toLowerCase();
      const filtered = products.filter((p) => {
        const matchQ =
          !q || p.title.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
        const matchC = c === "All Categories" || p.category === c;
        const matchB = b === "all brands" || p.brand.toLowerCase().includes(b);
        return matchQ && matchC && matchB;
      });
      shopGrid.innerHTML = filtered.map((p) => renderProductCard(p, true)).join("");
      if (shopCount) shopCount.innerHTML = `Showing <strong>${filtered.length}</strong> Products`;
    };
    searchInput.addEventListener("input", filterProducts);
    catSelect?.addEventListener("change", filterProducts);
    brandSelect.addEventListener("change", filterProducts);
  }

  // Dynamic form submission feedback
  const form = document.getElementById("dynamicForm");
  const status = document.getElementById("formStatus");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.textContent = "Submitted successfully. Our Jabalpur B2B sales team will respond shortly.";
      form.reset();
    });
  }

  // Add to Bulk Cart
  const addCartBtn = document.getElementById("addToCartBtn");
  if (addCartBtn) {
    addCartBtn.addEventListener("click", () => {
      state.cart.push(addCartBtn.dataset.sku);
      renderApp();
    });
  }

  // Bulk Order Fast SKU Entry Table
  const skuTable = document.getElementById("skuTable");
  const addSkuRowBtn = document.getElementById("addSkuRowBtn");
  const bulkAddCartBtn = document.getElementById("bulkAddCartBtn");
  if (skuTable && addSkuRowBtn) {
    const tbody = skuTable.querySelector("tbody");
    addSkuRowBtn.addEventListener("click", () => {
      const idx = tbody.querySelectorAll("tr").length + 1;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${idx}</td>
        <td><input type="text" value="" placeholder="Enter SKU (e.g. JDM-GLV-001, JDM-SYR-012)" style="width:100%;padding:0.45rem;border:1px solid var(--border-color);border-radius:var(--radius-md);" /></td>
        <td><input type="number" min="1" value="1" style="width:90px;padding:0.45rem;border:1px solid var(--border-color);border-radius:var(--radius-md);" /></td>
        <td><button type="button" class="btn btn-outline remove-sku-row" style="padding:0.35rem 0.6rem;">✕</button></td>
      `;
      tbody.appendChild(tr);
    });
    tbody.addEventListener("click", (e) => {
      if (e.target.closest(".remove-sku-row")) {
        e.target.closest("tr").remove();
      }
    });
    bulkAddCartBtn?.addEventListener("click", () => {
      tbody.querySelectorAll("tr").forEach((tr) => {
        const sku = tr.querySelector("input[type='text']")?.value.trim();
        if (sku) state.cart.push(sku);
      });
      navigate("/cart");
    });
  }
}

function renderApp() {
  const path = getCurrentPath();
  const app = document.getElementById("app");
  if (!app) return;
  app.innerHTML = [
    renderHeader(path),
    `<main>${renderRoute(path)}</main>`,
    renderFooter(),
  ].join("");
  bindEvents();
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand-logo" style="margin-bottom:0.75rem;">
              ${imgTag(navigation.logo.localPath, navigation.logo.sourceUrl, navigation.logo.alt)}
              <div class="brand-logo-text">
                <span class="brand-logo-title">${meta.siteName}</span>
                <span class="brand-logo-sub">MEDICAL &amp; DIAGNOSTIC B2B PROCUREMENT</span>
              </div>
            </div>
            <p style="font-size:0.85rem;color:var(--text-secondary);max-width:300px;margin-bottom:0.9rem;">
              Reliable B2B medical procurement for hospitals, laboratories and healthcare professionals across India.
            </p>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <span class="hero-pill">GST Invoicing</span>
              <span class="hero-pill">Jabalpur, Madhya Pradesh</span>
            </div>
          </div>
          ${navigation.footer.columns
            .slice(0, 2)
            .map(
              (col) => `
              <div>
                <div class="footer-heading">${col.heading}</div>
                <ul class="footer-links">
                  ${col.links
                    .map((link) => `<li><a href="${link.href}">${link.label}</a></li>`)
                    .join("")}
                </ul>
              </div>
            `
            )
            .join("")}
          <div>
            <div class="footer-heading">CONNECT WITH US</div>
            <p style="font-size:0.85rem;color:var(--text-secondary);">
              Talk to our team for product availability, quotations and bulk orders.
            </p>
            <div class="footer-connect-pills">
              <a href="${navigation.footer.columns[2].links[0].href}" class="footer-pill-btn">WhatsApp</a>
              <a href="${navigation.footer.columns[2].links[1].href}" class="footer-pill-btn">Email</a>
              <a href="${navigation.footer.columns[2].links[2].href}" class="footer-pill-btn">Call</a>
            </div>
            <a href="/request-quote" style="font-size:0.82rem;font-weight:600;color:#0f766e;">Request a business quote ↗</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 PATEL ASSOCIATES Private Limited. All rights reserved.</span>
          <span>CIN: ${meta.cin}</span>
        </div>
      </div>
    </footer>
  `;
}

applyMeta();
window.addEventListener("popstate", renderApp);
renderApp();
