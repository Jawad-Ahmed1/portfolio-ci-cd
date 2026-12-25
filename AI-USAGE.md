# AI Usage Log

- **Project:** Jawad Ahmed Javed — Personal Portfolio (`portfolio-ci-cd`)
- **Author:** Jawad-Ahmed1 (`chjawadjutt468@gmail.com`)
- **Date:** 25 December 2026
- **AI Tool Used:** Antigravity (Google DeepMind)

## Summary of Assistance
- Reviewed existing React + Vite + Tailwind portfolio in `d:\FYP\portfolio`.
- Adapted the Lab 2 CI/CD setup for a React + Vite project (per Section 20 of the lab manual):
  - Configured `base: '/portfolio-ci-cd/'` in `vite.config.js` for GitHub Pages project-site routing.
  - Added `.gitignore` to exclude `node_modules/`, `dist/`, and `.env*` while tracking `package-lock.json`.
  - Added `check` and `test` npm scripts to `package.json`.
  - Created `tests/site.test.mjs` to validate `dist/index.html` metadata, React section IDs (`about`, `skills`, `projects`, `contact`), and built asset paths.
  - Created `.github/workflows/pages.yml` with separate `build` and `deploy` jobs gated on `main`.
- Verified locally with `npm run check`, `npm run build`, and `npm test`.
