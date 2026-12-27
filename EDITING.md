# Editing this portfolio

This portfolio is built with a zero-dependency Node.js build script. Here's how to edit it:

## Colours

Change colours in `src/css/tokens.css`. All colours are defined as CSS custom properties (variables). No hard-coded colour values appear elsewhere in the source code.

## Navigation

The navigation is generated from the header template. To change the order or labels of nav links, edit the `generatePage` function in `scripts/build.mjs`, specifically the `PAGE_CONFIGS` section or the `renderHeader` helper.

## Projects

To add or modify projects, edit `content/projects.json`. Each project has these fields:
- `title`, `oneLiner`, `problem`, `built`, `tech`, `statusChip`, `statusText`, `repoUrl`

After editing, run `npm run build` to regenerate all pages.

## Skills

To modify the skills strips, edit `content/skills.json`. The structure has two rows of skills groups, each with a `name` and `skills` array.

## Experience

To edit education, experience or recognition, edit `content/experience.json`.

## Site data

To fill in your personal information, edit `content/site.json`. Required fields (for `--strict` mode):
- `siteUrl` - your site URL (e.g., `https://nidhibharvad.github.io/`)
- `email` - your email address
- `github` - your GitHub profile URL
- `linkedin` - your LinkedIn profile URL
- `resumeFile` - the filename of your resume PDF in `assets/resume/`

## Adding a resume PDF

1. Place your PDF file in `assets/resume/`
2. Set `resumeFile` in `content/site.json` to the filename
3. Run `npm run build` - the build will copy the PDF to `dist/` and add the download attribute to all Resume buttons

## Building and testing

- `npm run build` - generate all pages (warns on empty required fields)
- `npm run build -- --strict` - fail if required fields are missing or resume PDF is absent
- `npm run check` - run the integrity check
- `npm test` - run Playwright tests

## Important notes

- Never use PowerShell redirection (`>`, `>>`, `Out-File`, `Set-Content` with default encoding) to create or edit text files - this can corrupt the file encoding (BOM, CRLF issues). Always use the build script or Node scripts that read and write UTF-8 explicitly.
- Do not mention ResNet34 anywhere in the site content.
- The project name is spelled **Rowiee** (R-o-w-i-e-e) everywhere.
- Education wording is always "Diploma in Computer Engineering student" (never "graduate-level").