# Nidhi Bharvad — Portfolio Design & Build Rules

This file is the source of truth for the portfolio. Read it before changing the site.

## Identity

- Display name: **Nidhi Bharvad**
- Positioning: Computer Engineering student focused on AI/ML, Computer Vision, and LLM-powered tools.
- Availability: **Open to AI/ML internships and jobs.**
- Portfolio: https://bharvadnidhi9.github.io/
- GitHub: https://github.com/bharvadnidhi9
- LinkedIn: https://www.linkedin.com/in/nidhi-bharvad-0520a1366
- Email: bharvadnidhi11@gmail.com

## Design

Use a minimal, polished, dark technology aesthetic. Keep it personal and recognisable without making it look like a generic agency template or a gaming dashboard.

Palette direction:
- Background: `#0B1220`
- Card surface: `#111B2E`
- Primary text: `#F5F7FA`
- Supporting text: `#A7B4C7`
- Teal accent: use the current CSS design token consistently.
- Violet accent: `#9B8CFF`

Use CSS variables, readable contrast, clear type hierarchy, consistent spacing, and generous whitespace. Effects should support content, not overpower it.

## Homepage

Use the headline:

**I build vision and LLM-powered tools.**

Place the availability line directly underneath:

**Open to AI/ML internships and jobs.**

The hero should communicate the person's name, role, focus, availability, primary actions, and avatar without crowding the first screen.

Use the pixel-art avatar from the local asset directory. Preserve the entire character and object proportions. If a transparent cutout asset is added, prefer that asset and keep the original source separately.

## Motion

- Use subtle IntersectionObserver reveal animations.
- Use staggered reveals sparingly.
- Use predictable navigation highlighting.
- Never hijack scrolling.
- Respect `prefers-reduced-motion`.
- Content must remain visible if JavaScript fails or is disabled.

### Resume-only sparkle

Any cursor sparkle effect must attach only to Resume CTA elements:
- Short-lived, limited particles.
- Stop immediately on pointer leave.
- No global cursor listeners or full-page trails.
- Never show particles on cards, navigation, skills, or the general background.
- Disable for touch and reduced-motion users.

If there is no genuine resume PDF in `site/`, use:
`mailto:bharvadnidhi11@gmail.com?subject=Resume%20Request`.
Do not create a fake resume route.

## Skills

Show skills in recruiter-readable groups:
- Programming: Python, C, Rust, Java.
- Machine Learning & Deep Learning: broad category-level skills.
- Computer Vision: Computer Vision and Image Segmentation.
- Generative AI & LLMs.
- Currently Exploring: RAG, Agentic AI, MCP.

Do not present individual algorithms as headline skills. Do not put Prompt Engineering under Currently Exploring.

## Projects

Feature exactly four projects:
1. Rowiee
2. SafePulse
3. AI-Based Flood Segmentation
4. Weight Space Programming

Keep project status clear (in progress, prototype, academic, experimental). Do not invent accuracy, user counts, production deployment, performance figures, awards, or unsupported capabilities.

## Architecture — do not change without explicit approval

The published website is a plain static site:
- HTML in `site/**/*.html`
- CSS in `site/assets/css/style.css`
- Vanilla JavaScript in `site/assets/js/main.js`
- Images and local assets under `site/assets/`
- GitHub Pages publishes `site/`

Do not add Astro, React, Next.js, Vite, npm, package.json, package-lock.json, node_modules, Playwright, bundlers, or build dependencies. The previous Astro project is kept on a separate archive branch and must not be restored to active `main`.

## Validation and GitHub Actions

CI and deployment must use:
- `python3 scripts/check_static_site.py`
- `node --check site/assets/js/main.js`

Deployment artifact path must remain `site/`.

Every HTML page must have a non-empty title, a footer element (including valid tags with attributes), the shared stylesheet, and the shared JavaScript. Validate local links/assets and reject references that escape the published site directory.

Do not use brittle string checks such as searching for the exact substring `<footer>`; valid HTML attributes must be accepted.

Before completing a change:
1. Synchronize local `main` with `origin/main` using a safe fast-forward.
2. Inspect the working tree and preserve user changes.
3. Run the static validator and JS syntax check.
4. Preview the actual page.
5. Verify local links/assets and responsive layout.
6. Check CI and Pages deployment status.
7. Never force-push or overwrite remote main with a stale local branch.
8. State clearly which checks were not performed.
