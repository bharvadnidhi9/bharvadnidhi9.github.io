# Instructions for coding agents

Read `PORTFOLIO_DESIGN_AND_BUILD_RULES.md` before changing design, content, structure, or workflows. Treat it as the project contract.

## First: synchronize safely

Before editing or committing:

1. Run `git status --short --branch`.
2. Run `git fetch origin`.
3. Confirm the active branch is `main`.
4. Run `git pull --ff-only origin main`.
5. If the fast-forward fails or the branch has diverged, STOP and report it. Do not reset, rebase destructively, or force-push.

Never create a new commit from an old local ancestor when `origin/main` has advanced. Never use `git push --force` or rewrite the main branch history.

## Fixed architecture

The active website is a plain static site in `site/`:
- HTML
- CSS
- Vanilla JavaScript
- Local assets
- GitHub Pages

Do not add or restore Astro, React, Next.js, Vite, Tailwind build tooling, npm, package manifests, Node build steps, bundlers, Playwright, or unnecessary dependencies.

Keep GitHub Pages publishing the `site/` directory. Keep the current static validation and deployment workflows. Do not edit workflows unless a verified technical issue requires it.

The former Astro implementation is preserved separately in the archive branch. Do not restore it to `main`.

## Visual and content rules

- Display name: **Nidhi Bharvad**.
- Dark, minimal, professional technology design.
- Palette direction: navy `#0B1220`, teal, violet `#9B8CFF`, and readable neutral text.
- Hero headline: “I build vision and LLM-powered tools.”
- Availability line: “Open to AI/ML internships and jobs.”
- Use the approved local avatar asset and preserve its proportions.
- Scroll effects must be subtle and respect `prefers-reduced-motion`.
- Sparkle particles must be scoped only to Resume buttons. Never create a global cursor trail.
- No butterflies, cluttered floating decorations, or generic template-heavy UI.
- Exactly four projects: Rowiee, SafePulse, Flood Segmentation, Weight Space Programming.
- Keep technical claims accurate.

## Resume link

Only link to a real PDF file if it exists inside `site/`. Until then, use the email-request fallback:
`mailto:bharvadnidhi11@gmail.com?subject=Resume%20Request`.
Never link to a nonexistent `/resume/` page.

## Before completing any change

Run:

```bash
python3 scripts/check_static_site.py
node --check site/assets/js/main.js
```

Preview using:

```bash
python -m http.server 8000 --directory site
```

Review the actual browser rendering at desktop and mobile sizes. Verify all local links and assets. Do not weaken validation to hide an issue. Do not claim a browser test or deployment succeeded unless it was actually performed.
