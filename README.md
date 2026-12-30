# Nidhi Bharvad — Portfolio

Personal portfolio: https://bharvadnidhi9.github.io/

## Architecture

The published website is a plain static site in `site/`:

- HTML
- CSS
- Vanilla JavaScript
- Local assets
- GitHub Pages deployment through GitHub Actions

There is no frontend build step and no dependency installation.

## Local preview

Run from the repository root:

```bash
python -m http.server 8000 --directory site
```

Open http://localhost:8000/. If port 8000 is already in use, choose another port such as 8001.

## Validation

Run:

```bash
python3 scripts/check_static_site.py
node --check site/assets/js/main.js
```

The validation script checks HTML structure, footer elements, local links and assets, shared CSS/JavaScript, and the absence of obsolete framework/build files.

## Deployment

A push to `main` runs static validation and the GitHub Pages deployment workflow. GitHub Pages publishes the contents of `site/`.

Do not change the publishing directory or introduce a framework/build pipeline without an explicit architecture decision.

## Content guardrails

The site must display **Nidhi Bharvad** and feature exactly four projects:

1. Rowiee
2. SafePulse
3. AI-Based Flood Segmentation
4. Weight Space Programming

Keep project facts and contact details accurate. Do not invent performance metrics, production deployments, awards, or capabilities.
