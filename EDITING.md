# Editing guide — Nidhi Bharvad portfolio

Plain HTML/CSS/JS. No build tools, no frameworks, no dependencies. The site is deployed by GitHub Pages from the default branch (`main`) of `bharvadnidhi9/bharvadnidhi9.github.io`.

## Pages

| Page | File | What to edit |
|---|---|---|
| Home | `index.html` | Hero, ticker, sections 01–05, closing CTA |
| About | `about/index.html` | Page header, my story, education, experience (`id="experience"`), achievements (`id="achievements"`), closing CTA, next-page card |
| Skills | `skills/index.html` | Toolkit group cards, coursework chips, how-I-learn cards, closing CTA, next-page card |
| Projects | `projects/index.html` | Featured work rows, shared-practice cards, closing CTA, next-page card |
| Case study | `projects/<slug>/index.html` | Page header chips, plain-words callout, what I did, tech used, recognition (SafePulse only), prev/next cards, closing CTA |
| Contact | `contact/index.html` | Connect cards (mailto subjects/bodies), direct channels, what to include, closing note, next-page card |
| 404 | `404.html` | Friendly message and links |
| Journey redirect | `journey/index.html` | Redirect stub to `/about/#experience` (do not repurpose) |

## Shared shell

The `<head>` block, the `<!-- NAV:START -->`…`<!-- NAV:END -->` block, the `<!-- FOOTER:START -->`…`<!-- FOOTER:END -->` block, and the `<!-- FLY:START -->`…`<!-- FLY:END -->` block are **byte-for-byte identical** on every page.

To change the navbar or footer:
1. Edit the block between the markers in `index.html`.
2. Copy the identical block into every other HTML file, changing only the page title/description/canonical/og tags and the `aria-current="page"` link.
3. Re-run the Phase 7 checksum check (NAV/FOOTER/FLY checksums must match across pages).

## Colors

Change colors **only** in the `:root` block of `assets/css/styles.css`. Every value must already exist in her palette (mint `#C9EDDC`, mint-pale `#EAF7F0`, gray-green `#82968C`, plum `#4C3B4D`, slate `#6A706E`, sage `#89B6A5`) or be derived with `color-mix(in srgb, ...)` / `rgba()` of those colors. Never add a new hex color outside `:root`.

## How to add a project

1. Copy `projects/flood-segmentation/` to a new `projects/<slug>/` folder.
2. Edit the new page: title, description, canonical, breadcrumb, chips, plain-words, what-I-did, tech, prev/next links.
3. Add a featured row to `index.html` (section 03) and `projects/index.html` (section 01).
4. Add the page URL (with trailing slash) to `sitemap.xml`.
5. Update prev/next links on the neighboring case studies so the chain wraps around.

## How to add a skill

Open `skills/index.html`, section 01 Toolkit. Add a `<span class="chip chip--tier">Skill name</span>` in the group card that fits, using the right tier class:
- `chip--used` — solid (used)
- `chip--understood` — outline (understood)
- `chip--exploring` — dashed (exploring)

## Before you push

- Open every page in a browser and check it renders.
- Open the mobile menu on each page (menu button → Esc / link click closes it).
- Confirm no page links to a missing target (all `/`-rooted hrefs resolve).
- Never touch `assets/resume/Nidhi-Bharvad-Resume.pdf`.
