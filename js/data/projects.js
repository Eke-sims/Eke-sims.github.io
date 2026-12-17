/**
 * ============================================================================
 * PORTFOLIO PROJECTS LOADER (reads from ./data/projects.json)
 * ============================================================================
 * Projects are stored in ./data/projects.json so they can be edited directly
 * or managed via a Git-based CMS (e.g. Pages CMS / Decap CMS) without touching
 * application code.
 * ============================================================================
 */

let cachedData = null;

export async function loadProjectsData() {
  if (cachedData) return cachedData;
  const response = await fetch('./data/projects.json');
  if (!response.ok) {
    throw new Error(`Failed to load projects.json (${response.status})`);
  }
  cachedData = await response.json();
  return cachedData;
}

export async function getCategories() {
  const data = await loadProjectsData();
  return data.categories || [];
}

export async function getProjects() {
  const data = await loadProjectsData();
  return data.projects || [];
}

export async function getProjectBySlug(slug) {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) || null;
}

export async function getFeaturedProjects() {
  const projects = await getProjects();
  return projects.filter((p) => p.featured);
}

export async function getRelatedProjects(currentSlug, limit = 2) {
  const projects = await getProjects();
  const current = projects.find((p) => p.slug === currentSlug) || null;
  const others = projects.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((p) => p.category === current.category);
  const remaining = others.filter((p) => p.category !== current.category);
  return [...sameCategory, ...remaining].slice(0, limit);
}
