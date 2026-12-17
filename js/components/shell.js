/**
 * ============================================================================
 * SHARED SITE SHELL (HEADER, MOBILE DRAWER, CLOSING CTA, FOOTER, REVEAL)
 * ============================================================================
 */

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: './index.html' },
  { id: 'about', label: 'About', href: './about.html' },
  { id: 'services', label: 'Services', href: './services.html' },
  { id: 'portfolio', label: 'Portfolio', href: './portfolio.html' },
  { id: 'contact', label: 'Contact', href: './contact.html' }
];

export const ARROW_SVG = `<svg class="icon-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="10" x2="16" y2="10"/><polyline points="11 5 16 10 11 15"/></svg>`;

export function renderHeader(activePage) {
  const headerEl = document.getElementById('site-header');
  if (!headerEl) return;

  const desktopLinks = NAV_ITEMS.map(
    (item) =>
      `<a class="nav-link" href="${item.href}"${item.id === activePage ? ' aria-current="page"' : ''}>${item.label}</a>`
  ).join('');

  const mobileLinks = NAV_ITEMS.map(
    (item) =>
      `<a class="mobile-drawer__link" href="${item.href}"${item.id === activePage ? ' aria-current="page"' : ''}><span>${item.label}</span>${ARROW_SVG}</a>`
  ).join('');

  headerEl.className = 'site-header';
  headerEl.innerHTML = `
    <div class="container nav-inner">
      <a class="brand-mark" href="./index.html" aria-label="Eke Timileyin — Home">
        <img class="brand-mark__icon" src="./images/favicon.png" alt="" width="30" height="30">
        <span class="brand-mark__meta">
          <span class="brand-mark__name">Eke Timileyin</span>
          <span class="brand-mark__role">Digital Solutions Architect</span>
        </span>
      </a>

      <nav class="nav-desktop" aria-label="Primary Navigation">
        <div class="nav-links">${desktopLinks}</div>
        <a class="btn btn--primary btn--sm" href="./contact.html">
          Let's Work Together
          ${ARROW_SVG}
        </a>
      </nav>

      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Open navigation menu">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <line x1="4" y1="7" x2="20" y2="7"/>
          <line x1="4" y1="12" x2="20" y2="12"/>
          <line x1="4" y1="17" x2="20" y2="17"/>
        </svg>
      </button>
    </div>

    <div id="mobile-drawer" class="mobile-drawer" hidden aria-label="Mobile Navigation">
      <div class="mobile-drawer__links">${mobileLinks}</div>
      <div class="mobile-drawer__footer">
        <a class="btn btn--accent btn--lg" href="./contact.html">
          Let's Work Together
          ${ARROW_SVG}
        </a>
        <p style="font-size: 0.85rem; color: var(--text-muted);">
          Websites, Sales Funnels, AI Advertising &amp; Business Automation.
        </p>
      </div>
    </div>
  `;

  setupHeaderBehavior(headerEl);
}

function setupHeaderBehavior(headerEl) {
  const toggleBtn = headerEl.querySelector('.nav-toggle');
  const drawer = headerEl.querySelector('#mobile-drawer');
  if (!toggleBtn || !drawer) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    if (isOpen) {
      drawer.hidden = false;
      requestAnimationFrame(() => drawer.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
    } else {
      drawer.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (!drawer.classList.contains('is-open')) drawer.hidden = true;
      }, 260);
    }
  };

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!currentlyOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  const onScroll = () => {
    headerEl.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

export function renderClosingCTA(options = {}) {
  const el = document.getElementById('closing-cta');
  if (!el) return;

  const heading = options.heading || 'Have a project in mind?';
  const body =
    options.body ||
    "Let's turn your ideas into digital solutions that make a difference.";
  const ctaLabel = options.ctaLabel || 'Start a Project';

  el.className = 'section closing-cta';
  el.innerHTML = `
    <div class="container">
      <div class="closing-cta__panel" data-reveal>
        <div class="closing-cta__copy">
          <h2>${heading}</h2>
          <p class="lead">${body}</p>
        </div>
        <div class="closing-cta__actions">
          <a class="btn btn--light btn--lg" href="./contact.html">
            ${ctaLabel}
            ${ARROW_SVG}
          </a>
          <a class="btn btn--dark-outline btn--lg" href="./portfolio.html">
            View Case Studies
          </a>
        </div>
      </div>
    </div>
  `;
}

export function renderFooter() {
  const footerEl = document.getElementById('site-footer');
  if (!footerEl) return;

  const year = new Date().getFullYear();
  footerEl.className = 'site-footer';
  footerEl.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="footer-brand__title" href="./index.html">
            <img src="./images/favicon.png" alt="" width="28" height="28" style="border-radius: 6px;">
            <span>Eke Timileyin Marvelous</span>
          </a>
          <p>
            Digital Solutions Architect designing websites, conversion funnels, AI-powered advertising systems, and business workflow integrations.
          </p>
        </div>

        <div class="footer-col">
          <h3>Navigation</h3>
          <ul>
            <li><a href="./index.html">Home</a></li>
            <li><a href="./about.html">About</a></li>
            <li><a href="./services.html">Services</a></li>
            <li><a href="./portfolio.html">Portfolio</a></li>
            <li><a href="./contact.html">Contact</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Capabilities</h3>
          <ul>
            <li><a href="./services.html#websites">Website Design &amp; Dev</a></li>
            <li><a href="./services.html#funnels">Sales Funnels &amp; GHL</a></li>
            <li><a href="./services.html#ai-advertising">AI-Powered Advertising</a></li>
            <li><a href="./services.html#marketing">Digital Marketing</a></li>
            <li><a href="./services.html#automation">Automation &amp; Integration</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Connect</h3>
          <ul>
            <li><a href="https://github.com/Eke-sims" target="_blank" rel="noopener noreferrer">GitHub (@Eke-sims)</a></li>
            <li><a href="https://twitter.com/Timileyin_react" target="_blank" rel="noopener noreferrer">X / Twitter (@Timileyin_react)</a></li>
            <li><a href="./contact.html#platforms">LinkedIn, Upwork &amp; Fiverr</a></li>
            <li><a href="./contact.html">Project Enquiry Form</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; ${year} Eke Timileyin Marvelous. Digital Solutions Architect.</p>
        <p>Built with clean HTML, CSS &amp; modular JavaScript.</p>
      </div>
    </div>
  `;
}

export function initRevealObserver() {
  const nodes = document.querySelectorAll('[data-reveal]');
  if (!nodes.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );

  nodes.forEach((n) => observer.observe(n));
}

export function createProjectCardHTML(project) {
  return `
    <article class="project-card" data-reveal>
      <a class="project-card__media" href="./project.html?slug=${encodeURIComponent(project.slug)}" aria-label="View case study: ${project.title}">
        <div class="project-card__badge-wrap">
          <span class="tag tag--concept">${project.projectType}</span>
        </div>
        <img src="${project.thumbnail}" alt="${project.thumbnailAlt}" loading="lazy">
      </a>
      <div class="project-card__body">
        <div class="project-card__meta">
          <span>${project.industry}</span>
          <span>${project.category}</span>
        </div>
        <h3 class="project-card__title">
          <a href="./project.html?slug=${encodeURIComponent(project.slug)}">${project.title}</a>
        </h3>
        <p class="project-card__desc">${project.shortDesc}</p>
        <div class="project-card__footer">
          <a class="text-link" href="./project.html?slug=${encodeURIComponent(project.slug)}">
            View Case Study
            ${ARROW_SVG}
          </a>
        </div>
      </div>
    </article>
  `;
}
