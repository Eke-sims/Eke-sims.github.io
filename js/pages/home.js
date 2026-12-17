import {
  renderHeader,
  renderClosingCTA,
  renderFooter,
  initRevealObserver,
  createProjectCardHTML,
  ARROW_SVG
} from '../components/shell.js';
import { initHeroPortrait3D } from '../components/hero3d.js';
import { getFeaturedProjects } from '../data/projects.js';
import { SERVICES, PRINCIPLES, PROCESS_STEPS } from '../data/services.js';

renderHeader('home');
renderClosingCTA();
renderFooter();
initHeroPortrait3D('hero-3d-stage');

// Selected Work (3-4 strongest projects)
const selectedWorkGrid = document.getElementById('selected-work-grid');
if (selectedWorkGrid) {
  const featured = await getFeaturedProjects();
  selectedWorkGrid.innerHTML = featured
    .slice(0, 4)
    .map(createProjectCardHTML)
    .join('');
}

// Services Overview
const servicesGrid = document.getElementById('services-overview-grid');
if (servicesGrid) {
  servicesGrid.innerHTML = SERVICES.map((service, index) => {
    const wideClass = index >= 3 ? ' service-overview-card--wide' : '';
    return `
      <article class="service-overview-card${wideClass}" data-reveal>
        <div class="service-overview-card__head">
          <div class="service-overview-card__icon">${service.icon}</div>
        </div>
        <h3>${service.title}</h3>
        <p>${service.shortDesc}</p>
        <dl class="service-overview-card__blocks">
          <div class="service-mini-row">
            <dt>Problem Solved</dt>
            <dd>${service.problemSolved}</dd>
          </div>
          <div class="service-mini-row">
            <dt>Business Value</dt>
            <dd>${service.valueProvided}</dd>
          </div>
        </dl>
        <div style="padding-top: var(--space-2);">
          <a class="text-link" href="./services.html#${service.id}">
            Explore capability ${ARROW_SVG}
          </a>
        </div>
      </article>
    `;
  }).join('');
}

// Why Work With Me
const principlesGrid = document.getElementById('principles-grid');
if (principlesGrid) {
  principlesGrid.innerHTML = PRINCIPLES.map(
    (item) => `
      <article class="principle-item" data-reveal>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </article>
    `
  ).join('');
}

// Four-step Process
const processGrid = document.getElementById('process-grid');
if (processGrid) {
  processGrid.innerHTML = PROCESS_STEPS.map(
    (step) => `
      <article class="process-step" data-reveal>
        <span class="process-step__num">${step.step}. ${step.title}</span>
        <h3>${step.title}</h3>
        <p>${step.description}</p>
      </article>
    `
  ).join('');
}

initRevealObserver();
