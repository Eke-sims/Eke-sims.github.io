import {
  renderHeader,
  renderClosingCTA,
  renderFooter,
  initRevealObserver,
  ARROW_SVG
} from '../components/shell.js';
import { SERVICES } from '../data/services.js';
import { getProjectBySlug } from '../data/projects.js';

renderHeader('services');
renderClosingCTA({
  heading: 'Need a connected digital system rather than disconnected pieces?',
  body: 'Share where your website, funnel, marketing, or operations feel fragmented and we will map the right build.',
  ctaLabel: 'Enquire About a Service'
});
renderFooter();

const servicesListEl = document.getElementById('services-detail-list');
if (servicesListEl) {
  const serviceSections = await Promise.all(
    SERVICES.map(async (service) => {
      const relatedProjects = (
        await Promise.all(service.relatedSlugs.map((slug) => getProjectBySlug(slug)))
      ).filter(Boolean);

      const relatedLinksHTML = relatedProjects.length
        ? relatedProjects
            .map(
              (proj) =>
                `<a class="tag tag--accent" href="./project.html?slug=${encodeURIComponent(proj.slug)}">${proj.title}</a>`
            )
            .join('')
        : `<span class="tag">Available on request</span>`;

      return `
      <section class="service-band" id="${service.id}" aria-labelledby="service-title-${service.id}">
        <div class="container">
          <div class="service-detail-grid">
            <div class="service-detail__summary" data-reveal>
              <h2 id="service-title-${service.id}">${service.title}</h2>
              <p class="lead">${service.overview}</p>
              <div style="padding-top: var(--space-2);">
                <a class="btn btn--primary" href="./contact.html?service=${encodeURIComponent(service.title)}">
                  Enquire About ${service.title}
                  ${ARROW_SVG}
                </a>
              </div>
            </div>

            <div class="service-detail__panels" data-reveal data-reveal-delay="1">
              <div class="service-spec-card">
                <h3>Problems Addressed</h3>
                <p>${service.problemSolved}</p>
              </div>

              <div class="service-spec-card">
                <h3>Expected Business Value</h3>
                <p>${service.valueProvided}</p>
              </div>

              <div class="service-spec-card service-spec-card--full">
                <h3>What Is Included</h3>
                <ul class="competency-list">
                  ${service.deliverables.map((item) => `<li>${item}</li>`).join('')}
                </ul>
              </div>

              <div class="service-spec-card service-spec-card--full">
                <h3>Relevant Portfolio Examples</h3>
                <div class="service-examples">
                  ${relatedLinksHTML}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
    })
  );
  servicesListEl.innerHTML = serviceSections.join('');
}

initRevealObserver();
