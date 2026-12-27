# Personal Portfolio - Nidhi Bharvad

A fast, accessible, multi-page static website for Nidhi Bharvad, a Diploma in Computer Engineering student building vision and LLM-powered tools. The site is open to AI/ML internships and jobs.

## Quick Start

1. **Fill in `content/site.json`** with your personal data (siteUrl, email, github, linkedin, resumeFile)
2. **Place your resume PDF** in `assets/resume/`
3. **Run `npm run build`** to generate all pages
4. **Run `npm run check`** to verify integrity
5. In repository settings, set **GitHub Pages** to deploy from GitHub Actions

## Available Scripts

| Command | Description |
|---|---|
| `npm run build` | Generate all pages from templates and data files |
| `npm run build -- --strict` | Fail on missing required fields or resume PDF |
| `npm run check` | Run the integrity check |
| `npm test` | Run Playwright tests against `dist/` |
| `npm run dev` | Build then serve `dist/` locally |

## Repository Structure

```
content/              # Data files (site.json, projects.json, skills.json, experience.json)
src/templates/        # HTML templates with {{placeholders}}
src/css/              # CSS tokens and base styles
scripts/              # build.mjs (generator), check-integrity.mjs
dist/                 # Built output (git-ignored; deployed by workflow)
assets/               # Images, favicon, resume PDF
.github/workflows/     # GitHub Actions workflows
```

## Deployment

This site is designed for GitHub Pages. The `pages.yml` workflow builds the site on every push to the default branch and deploys the `dist/` artifact. The `integrity.yml` workflow runs the integrity check on every push and pull request.

## Development

- No JavaScript framework required - vanilla HTML/CSS/JS
- Fonts: Fraunces (display), DM Sans (body), JetBrains Mono (labels) from Google Fonts with `display=swap`
- Color palette: Silver, Taupe, Bark, Clay, Espresso
- WCAG AA contrast ratios maintained throughout
- Fully responsive, mobile-first design
- Accessible: skip link, ARIA labels, focus visible, reduced-motion support