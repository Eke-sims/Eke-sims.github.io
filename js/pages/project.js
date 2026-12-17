import {
  renderHeader,
  renderClosingCTA,
  renderFooter,
  initRevealObserver,
  createProjectCardHTML,
  ARROW_SVG
} from '../components/shell.js';
import { getProjects, getProjectBySlug, getRelatedProjects } from '../data/projects.js';

renderHeader('portfolio');
renderClosingCTA({
  heading: 'Want a solution built with this level of strategic clarity?',
  body: 'Share your goals and timeline and let us scope the right digital architecture for your business.',
  ctaLabel: 'Start a Similar Project'
});
renderFooter();

const params = new URLSearchParams(window.location.search);
const slug = params.get('slug');
const allProjects = await getProjects();
const project = (await getProjectBySlug(slug)) || allProjects[0];

if (project) {
  document.title = `${project.title} | Eke Timileyin — Case Study`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', project.shortDesc);
}

const caseStudyRoot = document.getElementById('case-study-root');

function renderInteractiveMockup(proj, mode = 'desktop') {
  const m = proj.mockup;
  const highlightsHTML = m.highlights
    .map(
      (item) => `
      <div style="padding: 1rem; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); background: var(--bg-canvas);">
        <div style="font-family: var(--font-mono); font-size: 0.7rem; text-transform: uppercase; color: var(--accent); margin-bottom: 0.25rem;">${item.label}</div>
        <div style="font-size: 0.925rem; font-weight: 600; color: var(--text-primary);">${item.value}</div>
      </div>
    `
    )
    .join('');

  if (mode === 'mobile') {
    return `
      <div class="mockup-stage__mobile">
        <div style="background: var(--bg-subtle); padding: 0.6rem 1rem; border-bottom: 1px solid var(--border-subtle); font-family: var(--font-mono); font-size: 0.7rem; text-align: center; color: var(--text-muted);">
          ${m.url}
        </div>
        <div style="padding: 1.5rem 1.25rem; background: var(--bg-surface); display: flex; flex-direction: column; gap: 1rem;">
          <span class="tag tag--accent" style="align-self: flex-start;">${proj.industry}</span>
          <h4 style="font-size: 1.5rem; line-height: 1.15;">${m.headline}</h4>
          <p style="font-size: 0.9rem; color: var(--text-secondary);">${m.subhead}</p>
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            <span class="btn btn--accent btn--sm" style="pointer-events: none;">${m.primaryAction}</span>
            <span class="btn btn--secondary btn--sm" style="pointer-events: none;">${m.secondaryAction}</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.65rem; padding-top: 0.5rem;">
            ${highlightsHTML}
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="browser-frame">
      <div class="browser-frame__bar">
        <div class="browser-frame__dots" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="browser-frame__url">${m.url}</div>
        <span class="tag">${proj.category}</span>
      </div>
      <div class="browser-frame__viewport" style="padding: clamp(1.5rem, 4vw, 3rem);">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 2rem; align-items: center;">
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <h4 style="font-size: clamp(1.5rem, 2.8vw, 2.125rem); line-height: 1.14;">${m.headline}</h4>
            <p style="color: var(--text-secondary);">${m.subhead}</p>
            <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; padding-top: 0.25rem;">
              <span class="btn btn--primary btn--sm" style="pointer-events: none;">${m.primaryAction}</span>
              <span class="btn btn--secondary btn--sm" style="pointer-events: none;">${m.secondaryAction}</span>
            </div>
          </div>
          <div>
            <img src="${proj.thumbnail}" alt="${proj.thumbnailAlt}" style="border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); width: 100%; height: auto;">
          </div>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--border-subtle);">
          ${highlightsHTML}
        </div>
      </div>
    </div>
  `;
}

if (caseStudyRoot && project) {
  const related = await getRelatedProjects(project.slug, 2);

  caseStudyRoot.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <a class="case-breadcrumb" href="./portfolio.html">
          <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="16" y1="10" x2="4" y2="10"/><polyline points="9 5 4 10 9 15"/></svg>
          Back to Portfolio
        </a>

        <div class="page-hero__inner" style="max-width: 900px;">
          <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
            <span class="tag tag--accent">${project.category}</span>
            <span class="tag tag--concept">${project.projectType}</span>
          </div>
          <h1>${project.title}</h1>
          <p class="lead">${project.overview}</p>
        </div>

        <dl class="case-meta-strip">
          <div class="case-meta-item">
            <dt>Client / Project Type</dt>
            <dd>${project.projectType}</dd>
          </div>
          <div class="case-meta-item">
            <dt>Industry</dt>
            <dd>${project.industry}</dd>
          </div>
          <div class="case-meta-item">
            <dt>Services Provided</dt>
            <dd>${project.servicesProvided.join(' · ')}</dd>
          </div>
          <div class="case-meta-item">
            <dt>Primary Focus</dt>
            <dd>${project.category}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="case-body-grid">
          <article class="case-block" data-reveal>
            <span class="case-block__label">01. The Challenge</span>
            <h3>Problem &amp; Friction</h3>
            <p>${project.challenge}</p>
          </article>

          <article class="case-block" data-reveal data-reveal-delay="1">
            <span class="case-block__label">02. The Strategy</span>
            <h3>Strategic Direction</h3>
            <p>${project.strategy}</p>
          </article>

          <article class="case-block case-block--full" data-reveal>
            <span class="case-block__label">03. Design &amp; Development Process</span>
            <h3>Execution Methodology</h3>
            <p>${project.process}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--subtle">
      <div class="container">
        <div class="section-header section-header--split">
          <div class="section-header__copy">
            <h2>Solution Architecture &amp; Interactive Preview</h2>
            <p>${project.solutionSummary}</p>
          </div>
          <div class="solution-tabs" role="tablist" aria-label="Solution viewport preview mode">
            <button type="button" class="solution-tab" role="tab" aria-selected="true" data-mode="desktop">Desktop View</button>
            <button type="button" class="solution-tab" role="tab" aria-selected="false" data-mode="mobile">Mobile View</button>
          </div>
        </div>

        <div id="mockup-stage" class="mockup-stage">
          ${renderInteractiveMockup(project, 'desktop')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2>Visual Presentation</h2>
        </div>
        <div class="case-gallery-grid">
          ${project.gallery
            .map(
              (item) => `
              <figure class="case-gallery-item" data-reveal>
                <img src="${item.src}" alt="${item.alt}" loading="lazy">
                <figcaption>${item.caption}</figcaption>
              </figure>
            `
            )
            .join('')}
        </div>

        <div class="case-body-grid" style="margin-top: var(--space-8);">
          <article class="case-block" data-reveal>
            <span class="case-block__label">06. Technologies &amp; Tools Used</span>
            <h3>Stack &amp; Capabilities</h3>
            <div class="tech-stack-list">
              ${project.technologies.map((tech) => `<span class="tag">${tech}</span>`).join('')}
            </div>
          </article>

          <article class="case-block" data-reveal data-reveal-delay="1">
            <span class="case-block__label">07. Project Outcome</span>
            <h3>Scope &amp; Takeaway</h3>
            <p>${project.outcome}</p>
            ${
              project.externalUrl
                ? `<div style="padding-top: var(--space-2);">
                     <a class="text-link" href="${project.externalUrl}" target="_blank" rel="noopener noreferrer">
                       Inspect Repository ${ARROW_SVG}
                     </a>
                   </div>`
                : ''
            }
          </article>
        </div>
      </div>
    </section>

    <section class="section section--subtle">
      <div class="container">
        <div class="section-header section-header--split">
          <div class="section-header__copy">
            <h2>Related Projects</h2>
          </div>
          <a class="text-link" href="./portfolio.html">
            All Portfolio Work ${ARROW_SVG}
          </a>
        </div>
        <div class="projects-grid">
          ${related.map(createProjectCardHTML).join('')}
        </div>
      </div>
    </section>
  `;

  // Wire desktop / mobile preview tabs
  const stageEl = document.getElementById('mockup-stage');
  caseStudyRoot.querySelectorAll('.solution-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.getAttribute('data-mode');
      caseStudyRoot.querySelectorAll('.solution-tab').forEach((t) => {
        t.setAttribute('aria-selected', String(t === tab));
      });
      if (stageEl) {
        stageEl.innerHTML = renderInteractiveMockup(project, mode);
      }
    });
  });
}

initRevealObserver();
