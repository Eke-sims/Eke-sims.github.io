import {
  renderHeader,
  renderClosingCTA,
  renderFooter,
  initRevealObserver,
  createProjectCardHTML
} from '../components/shell.js';
import { getCategories, getProjects } from '../data/projects.js';

renderHeader('portfolio');
renderClosingCTA({
  heading: 'Have a project that needs structured execution?',
  body: 'Whether you need a flagship website, a conversion funnel, or an automated workflow, let us discuss the right approach.',
  ctaLabel: 'Start a Project'
});
renderFooter();

const filterPillsEl = document.getElementById('filter-pills');
const portfolioGridEl = document.getElementById('portfolio-grid');
const filterCountEl = document.getElementById('filter-count');

const [CATEGORIES, PROJECTS] = await Promise.all([getCategories(), getProjects()]);

const params = new URLSearchParams(window.location.search);
const initialCategory = CATEGORIES.includes(params.get('category'))
  ? params.get('category')
  : 'All';

let activeCategory = initialCategory;

function renderFilters() {
  if (!filterPillsEl) return;
  filterPillsEl.innerHTML = CATEGORIES.map(
    (category) => `
      <button
        type="button"
        class="filter-btn"
        data-category="${category}"
        aria-pressed="${String(category === activeCategory)}"
      >
        ${category}
      </button>
    `
  ).join('');

  filterPillsEl.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-category');
      const nextUrl = new URL(window.location.href);
      if (activeCategory === 'All') {
        nextUrl.searchParams.delete('category');
      } else {
        nextUrl.searchParams.set('category', activeCategory);
      }
      window.history.replaceState({}, '', nextUrl);
      renderFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  if (!portfolioGridEl) return;
  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  if (filterCountEl) {
    filterCountEl.textContent = `Showing ${filtered.length} of ${PROJECTS.length} projects`;
  }

  portfolioGridEl.innerHTML = filtered.map(createProjectCardHTML).join('');
  initRevealObserver();
}

renderFilters();
renderProjects();
