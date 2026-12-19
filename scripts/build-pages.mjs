import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const ROOT = process.cwd(); // portfolio/
const SRC = `${ROOT}/src`;
const OUT = ROOT;

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ---------- Read shared data ---------- */

const navItems = JSON.parse(readFileSync(`${SRC}/nav.json`, 'utf8'));
const layout = readFileSync(`${SRC}/layout.html`, 'utf8');

/* ---------- Build shared nav markup from src/nav.json (single source) ---------- */

function navList(extraClass) {
  return navItems
    .map((item) => {
      const cls = item.external ? 'nav-link nav-resume' : `nav-link text-slate ${extraClass || ''}`;
      const extra = item.external ? ' target="_blank" rel="noopener noreferrer" download' : '';
      return `        <li><a href="${item.href}" class="${cls}"${extra}>${escapeHtml(item.label)}</a></li>`;
    })
    .join('\n');
}

const mobileLinks = navItems
  .map((item) => {
    const extra = item.external ? ' target="_blank" rel="noopener noreferrer" download' : '';
    return `        <a href="${item.href}" class="nav-link${item.external ? ' nav-resume' : ''}"${extra}>${escapeHtml(item.label)}</a>`;
  })
  .join('\n');

const headerHtml = `    <header>
    <nav class="container">
      <a href="/" class="brand">Nidhi Bharvad</a>
      <ul class="nav-links" id="nav-links">
${navList()}
      </ul>
      <button class="menu-btn" id="mobile-menu-btn" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobile-menu">
        <svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
      </button>
    </nav>
    <div id="mobile-menu" hidden>
      <button id="menu-close" aria-label="Close menu">
        <svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
${mobileLinks}
    </div>
  </header>`;

const footerHtml = `  <footer class="container">
    <div class="footer-inner">
      <a href="/" class="footer-name">Nidhi Bharvad</a>
      <ul class="footer-links">
        <li><a href="https://github.com/bharvadnidhi9" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href="https://www.linkedin.com/in/nidhi-bharvad-0520a1366" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a href="mailto:bharvadnidhi11@gmail.com">Email</a></li>
        <li><a href="/" class="back-to-top">Back to top</a></li>
      </ul>
    </div>
    <p class="footer-copy">&copy; <span id="year"></span> Nidhi Bharvad.</p>
  </footer>`;

const scriptsHtml = `  <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "Nidhi Bharvad",
      "url": "https://bharvadnidhi9.github.io/",
      "jobTitle": "Computer Engineering Student and Aspiring AI Engineer",
      "sameAs": [
        "https://github.com/bharvadnidhi9",
        "https://www.linkedin.com/in/nidhi-bharvad-0520a1366"
      ]
    }
  </script>

  <script type="module" src="js/app.js"></script>`;

/* ---------- Page definitions (template -> output) ---------- */

const pages = [
  { template: 'index.html', output: 'index.html' },
  { template: 'projects.html', output: 'projects.html' },
  { template: 'about.html', output: 'about.html' },
  { template: 'skills.html', output: 'skills.html' },
  { template: 'experience.html', output: 'experience.html' },
  { template: 'contact.html', output: 'contact.html' },
  { template: '404.html', output: '404.html' },
];

function parseFrontmatter(text) {
  const match = text.match(/^<!--\s*FM:\s*(.*?)\s*-->\n([\s\S]*)$/);
  if (!match) throw new Error('Page template missing frontmatter comment: <!-- FM: ... -->');
  const raw = match[1];
  const body = match[2];
  const fm = {};
  for (const pair of raw.split(/\s+(?=\w+=)/)) {
    const [key, ...valParts] = pair.split('=');
    const val = valParts.join('=').replace(/^"(.*)"$/, '$1');
    fm[key] = val;
  }
  return { fm, body };
}

/* ---------- Assemble each page ---------- */

for (const { template, output } of pages) {
  const srcText = readFileSync(`${SRC}/pages/${template}`, 'utf8');
  const { fm, body } = parseFrontmatter(srcText);

  const title = escapeHtml(fm.title || 'Nidhi Bharvad');
  const desc = escapeHtml(fm.desc || '');
  const ogTitle = escapeHtml(fm.ogTitle || fm.title || 'Nidhi Bharvad');
  const ogDesc = escapeHtml(fm.ogDesc || fm.desc || '');
  const canonical = fm.canonical || `/${output}`;

  let html = layout
    .replace(/{{TITLE}}/g, title)
    .replace(/{{DESC}}/g, desc)
    .replace(/{{OG_TITLE}}/g, ogTitle)
    .replace(/{{OG_DESC}}/g, ogDesc)
    .replace(/{{CANONICAL}}/g, canonical)
    .replace(/{{BODY}}/g, body.trim())
    .replace(/{{HEADER}}/g, headerHtml)
    .replace(/{{FOOTER}}/g, footerHtml)
    .replace(/{{SCRIPTS}}/g, scriptsHtml);

  writeFileSync(`${OUT}/${output}`, html);
  console.log(`built ${output} (title: ${fm.title})`);
}

console.log(`\n${pages.length} page(s) built.`);
