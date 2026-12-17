# Eke Timileyin Marvelous — Digital Solutions Architect Portfolio

Personal portfolio website for **Eke Timileyin Marvelous**, Digital Solutions Architect specializing in Website Design & Development, Sales Funnels & Conversion Systems (GoHighLevel), AI-Powered Advertising, Digital Marketing, and Automation & Digital Integration.

## Architecture

Zero-build static site engineered with semantic HTML5, modular CSS design tokens, and ES6 Modules for instant GitHub Pages deployment (`Eke-sims.github.io`).

- `index.html` — Home (Hero architecture switcher, Selected Work, Services Overview, Why Work With Me, 4-Step Process, Closing CTA)
- `about.html` — About (Positioning, studio portrait, competencies, philosophy & values, journey, printable CV summary)
- `services.html` — Services (Detailed breakdown of 5 interconnected capabilities)
- `portfolio.html` — Portfolio (Filterable gallery across 5 categories)
- `project.html` — Dynamic Case Study template (`?slug=...`)
- `contact.html` — Contact (Validated enquiry form + platform directory)
- `js/data/projects.js` — Editable project catalog
- `js/data/services.js` — Editable service & process catalog
- `css/tokens.css`, `base.css`, `components.css`, `pages.css` — Modular design system

## Running Locally

Serve the root directory over HTTP (required for ES modules):

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.
