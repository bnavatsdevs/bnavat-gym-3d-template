import {
  buildWhatsAppUrl,
  createMembershipMessage,
  createProgramSessionMessage,
} from './whatsapp.js';

export function hydrateDom(config) {
  const root = document.documentElement;
  if (config.theme) {
    if (config.theme.obsidianBg) root.style.setProperty('--bg-obsidian', config.theme.obsidianBg);
    if (config.theme.obsidianElevated) root.style.setProperty('--bg-obsidian-elevated', config.theme.obsidianElevated);
    if (config.theme.warmConcreteBg)
      root.style.setProperty('--bg-warm-concrete', config.theme.warmConcreteBg);
    if (config.theme.voltAccent) root.style.setProperty('--accent-volt', config.theme.voltAccent);
    if (config.theme.steelAccent) root.style.setProperty('--accent-steel', config.theme.steelAccent);
  }

  document.title = `${config.clubName} — Athletic Performance & Strength Club | BNAVAT`;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && typeof text === 'string') el.textContent = text;
  };

  setText('preloader-brand', config.clubName);
  setText('nav-brand-text', config.clubName);
  setText('footer-brand-text', config.clubName);
  setText('hero-watermark', config.watermarkText);
  // Reassert the intro's visible state on every hydration; the 3D layer must
  // never be allowed to suppress the semantic HTML copy or its actions.
  const heroEditorial = document.querySelector('.hero-editorial');
  if (heroEditorial) {
    heroEditorial.hidden = false;
    heroEditorial.removeAttribute('aria-hidden');
    heroEditorial.style.visibility = 'visible';
    heroEditorial.style.opacity = '1';
  }
  ['hero-eyebrow', 'hero-headline', 'hero-subline', 'hero-primary-cta', 'hero-secondary-cta'].forEach((id) => {
    const node = document.getElementById(id);
    if (node) {
      node.hidden = false;
      node.removeAttribute('aria-hidden');
      node.style.visibility = 'visible';
      node.style.opacity = '1';
    }
  });
  setText('hero-eyebrow', config.hero?.eyebrow);
  setText('hero-headline', config.hero?.headline);
  setText('hero-subline', config.hero?.subline);
  setText('hero-primary-cta', config.hero?.primaryCta);
  setText('hero-secondary-cta', config.hero?.secondaryCta);
  setText('hotspot-hint-text', config.hero?.hotspotHint);

  if (config.coach) {
    setText('coach-monogram', config.coach.monogram);
    setText('coach-name', config.coach.name);
    setText('coach-cert', config.coach.cert);
    setText('coach-role', config.coach.role);
    setText('coach-quote', config.coach.quote);
  }

  // 4-Column Club Metrics Bar
  const metricsContainer = document.getElementById('club-metrics');
  if (metricsContainer && Array.isArray(config.metrics)) {
    metricsContainer.innerHTML = config.metrics
      .map(
        (m) => `
        <div class="metric-item">
          <span class="metric-val">${m.value}</span>
          <span class="metric-lbl">${m.label}</span>
        </div>
      `
      )
      .join('');
  }

  // Camera Presets
  const cameraPresetsEl = document.getElementById('camera-presets');
  if (cameraPresetsEl && Array.isArray(config.cameraPresets)) {
    cameraPresetsEl.innerHTML = config.cameraPresets
      .map(
        (preset, idx) => `
        <button
          type="button"
          class="cam-btn ${idx === 0 ? 'is-active' : ''}"
          data-preset-id="${preset.id}"
        >
          ${preset.label}
        </button>
      `
      )
      .join('');
  }

  // Program Filter Tabs
  const tabsEl = document.getElementById('program-tabs');
  if (tabsEl && Array.isArray(config.programCategories)) {
    tabsEl.innerHTML = config.programCategories
      .map(
        (cat, idx) => `
        <button
          type="button"
          class="tab-btn ${idx === 0 ? 'is-active' : ''}"
          role="tab"
          aria-selected="${idx === 0 ? 'true' : 'false'}"
          data-category="${cat.id}"
        >
          ${cat.label}
        </button>
      `
      )
      .join('');
  }

  // Render default category programs
  const activeCategory = config.programCategories?.[0]?.id || 'strength';
  renderPrograms(config, activeCategory);

  // Three clear membership options with transparent rupee pricing
  const membershipGrid = document.getElementById('membership-grid');
  if (membershipGrid && Array.isArray(config.memberships)) {
    membershipGrid.innerHTML = config.memberships
      .map((plan) => {
        const waHref = buildWhatsAppUrl(
          config.whatsappNumber,
          createMembershipMessage(config.clubName, plan)
        );
        return `
          <article class="plan-card ${plan.featured ? 'is-featured' : ''}">
            <div>
              <span class="plan-tier">${plan.tier}</span>
              <h3 class="plan-name">${plan.name}</h3>
              <div class="plan-price-row">
                <span class="plan-price">${plan.price}</span>
                <span class="plan-period">${plan.period}</span>
              </div>
              <span class="plan-tag">${plan.badge}</span>
              <ul class="plan-perks">
                ${plan.perks.map((perk) => `<li>${perk}</li>`).join('')}
              </ul>
            </div>
            <a
              href="${waHref}"
              target="_blank"
              rel="noopener noreferrer"
              class="${plan.featured ? 'btn-volt btn-full' : 'btn-glass btn-full'}"
            >
              Select ${plan.name}
            </a>
          </article>
        `;
      })
      .join('');
  }

  // Member Reviews
  const reviewsGrid = document.getElementById('reviews-grid');
  if (reviewsGrid && Array.isArray(config.reviews)) {
    reviewsGrid.innerHTML = config.reviews
      .map(
        (rev) => `
        <article class="review-card">
          <p class="review-quote">"${rev.quote}"</p>
          <div>
            <div class="review-author">${rev.author}</div>
            <div class="review-meta">${rev.meta}</div>
          </div>
        </article>
      `
      )
      .join('');
  }

  // FAQ Accordion
  const faqList = document.getElementById('faq-list');
  if (faqList && Array.isArray(config.faqs)) {
    faqList.innerHTML = config.faqs
      .map(
        (item, idx) => `
        <div class="faq-item">
          <button
            type="button"
            class="faq-trigger"
            aria-expanded="${idx === 0 ? 'true' : 'false'}"
            aria-controls="faq-panel-${idx}"
            id="faq-trigger-${idx}"
          >
            <span>${item.q}</span>
            <span class="faq-icon" aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
          </button>
          <div
            id="faq-panel-${idx}"
            class="faq-panel ${idx === 0 ? '' : 'hidden'}"
            role="region"
            aria-labelledby="faq-trigger-${idx}"
          >
            ${item.a}
          </div>
        </div>
      `
      )
      .join('');
  }

  // Location & Direct WhatsApp / Phone / Maps Links
  setText('club-location-title', config.locationTitle);
  setText('club-address', config.address);
  setText('club-hours', config.hours);

  const phoneLink = document.getElementById('club-phone-link');
  if (phoneLink) {
    phoneLink.textContent = config.phoneDisplay;
    phoneLink.href = config.phoneHref;
  }

  const mapsBtn = document.getElementById('google-maps-btn');
  if (mapsBtn && config.googleMapsUrl) {
    mapsBtn.href = config.googleMapsUrl;
  }

  const directWaBtn = document.getElementById('direct-wa-btn');
  if (directWaBtn) { directWaBtn.textContent=`Chat on WhatsApp (${config.phoneDisplay})`; directWaBtn.href=buildWhatsAppUrl(config.whatsappNumber,`Hi ${config.clubName}, I'd like quick info about visiting the club.`); }
  const footerPhone=document.getElementById('footer-phone-link');if(footerPhone){footerPhone.href=config.phoneHref;footerPhone.textContent=config.phoneDisplay;}
  const footerEmail=document.getElementById('footer-email-link');if(footerEmail){footerEmail.href=`mailto:${config.email}`;footerEmail.textContent=config.email;}
  const footerWhatsApp=document.getElementById('footer-wa-link');if(footerWhatsApp)footerWhatsApp.href=buildWhatsAppUrl(config.whatsappNumber,`Hi ${config.clubName}, I'd like to book a 3-day trial.`);
  const footerMaps=document.getElementById('footer-map-link');if(footerMaps)footerMaps.href=config.googleMapsUrl;

  // Footer & BNAVAT Attribution
  setText('footer-copy', `© 2026 ${config.clubName} Performance Club. All rights reserved. All prices in ₹. Zero joining fees.`);
  const creditEl = document.getElementById('bnavat-credit');
  if (creditEl) {
    creditEl.textContent = config.attributionText || 'Digital Architecture by BNAVAT';
    creditEl.href = config.attributionUrl || 'https://bnavat.vercel.app/';
  }
}

export function renderPrograms(config, categoryId) {
  const programGrid = document.getElementById('program-grid');
  if (!programGrid) return;

  const filtered = (config.programs || []).filter((p) => p.category === categoryId);
  programGrid.innerHTML = filtered
    .map((prog) => {
      const waUrl = buildWhatsAppUrl(
        config.whatsappNumber,
        createProgramSessionMessage(config.clubName, prog)
      );
      return `
        <article class="program-card">
          <div>
            <div class="program-top">
              <span class="program-badge">${prog.badge}</span>
              <span class="program-intensity">${prog.intensity}</span>
            </div>
            <h3 class="program-title">${prog.title}</h3>
            <p class="program-summary">${prog.summary}</p>
          </div>
          <div>
            <div class="program-schedule">${prog.schedule}</div>
            <a
              href="${waUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-dark-action btn-full"
              style="margin-top: 0.75rem;"
            >
              Book Session on WhatsApp
            </a>
          </div>
        </article>
      `;
    })
    .join('');
}

