#!/usr/bin/env node
// build.mjs - Generates all pages from templates and data files
import fs from 'fs';
import path from 'path';

// Base directory - the portfolio repository root
const REPO_DIR = path.resolve('.'); // C:\Users\ASUS\OneDrive\Documents\Portfolio

const CONTENT_DIR = path.join(REPO_DIR, 'content');
const SRC_DIR = path.join(REPO_DIR, 'src');
const DIST_DIR = path.join(REPO_DIR, 'dist');
const TEMPLATES_DIR = path.join(SRC_DIR, 'templates');

// --- Read data files ---
function readJSON(filename) {
  const data = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, filename), 'utf-8'));
  return data;
}

const siteData = readJSON('site.json');
const projectsData = readJSON('projects.json');
const skillsData = readJSON('skills.json');
const experienceData = readJSON('experience.json');

// --- Detect empty fields ---
function detectEmptyFields(obj, prefix = '') {
  const missing = [];
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (value === '' || value === null) {
      missing.push(fullKey);
    } else if (typeof value === 'object' && !Array.isArray(value)) {
      missing.push(...detectEmptyFields(value, fullKey));
    }
  }
  return missing;
}

function reportBuild(strict = false) {
  console.log('=== BUILD REPORT ===');
  const empty = detectEmptyFields(siteData);
  if (empty.length > 0) {
    console.warn(`Empty fields in site.json: ${empty.join(', ')}`);
  } else {
    console.log('All site.json fields are populated.');
  }

  const required = ['siteUrl', 'email', 'github', 'linkedin', 'resumeFile'];
  const missingRequired = required.filter(f => !siteData[f]);
  if (strict && missingRequired.length > 0) {
    console.error(`Missing required fields: ${missingRequired.join(', ')}`);
    process.exit(1);
  }
  if (missingRequired.length > 0) {
    console.warn(`(Run with \`--strict\` to fail on missing required fields: ${missingRequired.join(', ')})`);
  }

  if (siteData.resumeFile) {
    const resumePath = path.join(REPO_DIR, 'assets', 'resume', siteData.resumeFile);
    if (!fs.existsSync(resumePath)) {
      console.error(`Resume file not found: ${resumePath}`);
      if (strict) process.exit(1);
    }
  }

  for (const p of projectsData.projects) {
    const empty = detectEmptyFields(p, 'projects');
    if (empty.length > 0) console.warn(`Project "${p.title}" has empty fields: ${empty.join(', ')}`);
  }
}

// --- CSS tokens ---
const tokensCss = `:root {
  --silver: #C4BBAF;
  --taupe: #A5978B;
  --bark: #5C4742;
  --clay: #8D5B4C;
  --espresso: #5A2A27;
  --paper: #E6E2DD;
  --paper-hi: #F2F0ED;
  --ink: #321715;
  --bark-deep: #392C29;
  --clay-ink: #664237;
}`;

// --- Substitute simple placeholders ---
function substitute(template, values) {
  return template.replace(/{{\s*(\w+)\s*}}/g, (match, key) => {
    if (values[key] !== undefined) {
      return values[key];
    }
    return match;
  });
}

// Generate project cards HTML for home page
function makeProjectCards(projects) {
  const cards = projects.map((p, i) => {
    const techSpans = p.tech.map(t => ` <span class="chip ">${t}</span>`).join('');
    return ` <div class="project-card"> <div class="number-panel">${i + 1}</div>
      <h3 class="project-title">${p.title}</h3>
      <p class="project-one-liner">${p.oneLiner}</p>
      <div class="problem"><p>${p.problem}</p></div>
      <div class="built"><p>${p.built}</p></div>
      <div class="tech-chips">${techSpans}</div>
      <div class="status">${p.statusChip}</div>
      <a href="/projects/${p.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}/" class="read-link">Read case study</a> </div> `;
  }).join('');
  return cards;
}

// Generate skills strip HTML
function makeSkillsStrip(skillsData) {
  const group0 = skillsData.skillsGroups[0] ? skillsData.skillsGroups[0].skills : [];
  const group1 = skillsData.skillsGroups[1] ? skillsData.skillsGroups[1].skills : [];

  // Row 1 pills
  const row1Pills = group0.map(l => ` <span class="pill">${l}</span>`).join('');

  // Row 2 pills
  const row2Pills = group1.map(l => ` <span class="pill">${l}</span>`).join('');

  return `<div class="skills-strip-wrapper">
    <div class="skills-row row1"> <div class="skills-track">${row1Pills}</div> </div>
    <div class="skills-row row2"> <div class="skills-track">${row2Pills}</div> </div>
  </div>`;
}

// Generate timeline HTML
function makeTimeline(experienceData) {
  let html = '';

  // Education items
  experienceData.education.forEach((edu) => {
    const period = edu.period ? `<p class="period">${edu.period}</p>` : '';
    html += ` <div class="timeline-item"> <div class="timeline-dot"></div>
      <div class="timeline-content"> <h3>${edu.degree || edu.institution}</h3>
        <p class="institution">${edu.institution}</p>${period} </div> </div> `;
  });

  // Experience items
  experienceData.experience.forEach((exp) => {
    html += ` <div class="timeline-item"> <div class="timeline-dot"></div>
      <div class="timeline-content"> <h3>${exp.title}</h3>
        <p class="role">${exp.role}</p> <p class="company">${exp.company}</p>
        <ul> ${exp.bullets.map(b => `<li>${b}</li>`).join('')} </ul> </div> </div> `;
  });

  // Recognition items
  experienceData.recognition.forEach((rec) => {
    html += ` <div class="timeline-item recognition"> <div class="timeline-dot"></div>
      <div class="timeline-content"> <h3>${rec.title}</h3> <p>${rec.description}</p> </div> </div> `;
  });

  return html;
}

// Generate interest chips HTML
function makeInterestChips(interests) {
  return interests.map(i => ` <span class="chip">${i}</span>`).join(' ');
}

// Generate education rows HTML
function makeEducationRows(education, coursework) {
  let html = '';
  education.forEach((edu) => {
    const courses = coursework.map(c => ` <span class="chip ">${c}</span>`).join(' ');
    html += ` <div class="education-row"> <div class="education-institution">${edu.institution}</div>
      <div class="education-degree">${edu.degree || ''}</div>
      <div class="education-period">${edu.period || ''}</div>
      <div class="education-coursework">${courses}</div> </div> `;
  });
  return html;
}

// Generate case study page HTML for a single project
function makeCaseStudyPage(proj, sd, pd) {
  const techSpans = proj.tech.map(t => ` <span class="chip ">${t}</span>`).join('');

  const statusText = proj.statusText || 'Experimental project';

  let repoLink = '';
  if (proj.repoUrl) {
    repoLink = ` <a href="${proj.repoUrl}" class="project-link" rel="noopener noreferrer">Repository</a> `;
  }

  // Read the about template
  let template = fs.readFileSync(path.join(SRC_DIR, 'templates', 'about.html'), 'utf-8');

  // Replace the main placeholders
  template = template
    .replace('{{eyebrow}}', 'Projects')
    .replace('{{h1}}', proj.title)
    .replace('{{h1Sub}}', '');

  // Build the case study content
  const caseStudyContent = `
    <div class="case-study-content">
      <section class="summary">
        <h3>Summary</h3> <p>${proj.summary || ''}</p> </section>
      <section class="problem">
        <h3>The problem</h3> <p>${proj.problem || ''}</p> </section>
      <section class="built">
        <h3>What I built</h3> <ul> ${(proj.built ? (Array.isArray(proj.built) ? proj.built : proj.built.split('; ')) : []).map(b => `<li>${b}</li>`).join('')} </ul> </section>
      <section class="technology"> <h3>Technology</h3> <div class="tech-chips">${techSpans}</div> </section>
      <section class="status"> <h3>Status</h3> <p>${statusText}</p> </section>
      ${repoLink}
    </div> `;

  // Insert the case study content into the template, replacing the recognitionCards area
  template = template.replace('{{recognitionCards}}', caseStudyContent);

  // Write the full HTML
  let html = ` <!DOCTYPE html>
<html lang="en"> <head>
  <meta charset="UTF-8"> <meta name="viewport" content="width=device-width, initial-scale=1"> <title>${proj.title}</title>
  <link rel="canonical" href="${sd.siteUrl || ''}/projects/${proj.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}/'> <meta name="description" content="${sd.shortBio || ''}">
  <link rel="preconnect" href="https://fonts.googleapis.com"> <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin> <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,700;1,400;1,700&family=DM+Sans:ital,0@400;1,500;1,600&family=JetBrains+Mono:ital,wght@0,400;0,500;1,400;1,500&display=swap" rel="stylesheet"> <link rel="icon" type="image/svg+xml" href="/assets/img/favicon.svg"> </head>
<body> <a href="#main" class="skip-link">Skip to main content</a> <header> <nav>...</nav> </header> <main id="main"> <div class="page-header"> <span class="eyebrow">Projects</span> <h1>${proj.title}</h1> <p class="page-subtitle"></p> <div class="clay-rule"></div> </div> ${caseStudyContent} </main> <footer> <!-- footer will be injected --> </footer> </body> </html> `;

  return html;
}

// --- Page configurations ---
const PAGE_CONFIGS = {
  home: {
    title: `${siteData.name} — Portfolio`,
    eyebrow: 'Home',
    h1: siteData.headline || 'I build vision and LLM-powered tools.',
    roleLine: siteData.roleLine || 'Diploma in Computer Engineering student · Aspiring AI engineer',
    availability: siteData.availability || 'Open to AI/ML internships and jobs.',
    shortBio: siteData.shortBio || 'Nidhi Bharvad is a Diploma in Computer Engineering student focused on AI, machine learning, and software development. She builds vision and LLM-powered tools and is open to AI/ML internships and jobs.',
    goalStatement: siteData.goalStatement || "I'm working towards becoming an AI Engineer with strong foundations in Computer Science and practical experience in developing intelligent applications.",
    showDownloadResume: !!siteData.resumeFile,
    skillsStrip: makeSkillsStrip(skillsData),
    projectCards: makeProjectCards(projectsData.projects),
    closingBand: `<div class="closing-band"> <p>Open to AI/ML internships and jobs.</p> <button class="btn btn-primary">Download Resume</button> <button class="btn btn-tertiary">Get in touch</button> </div>`,
  },
  projects: {
    title: `${siteData.name} — Projects`,
    eyebrow: 'Projects',
    h1: 'Projects',
    h1Sub: 'My work',
    projectRows: projectsData.projects.map((p, i) => {
      const techSpans = p.tech.map(t => ` <span class="chip ">${t}</span>`).join('');
      return ` <div class="project-row"> <div class="number-panel">${i + 1}</div>
        <div class="project-body"> <h3 class="project-title">${p.title}</h3>
          <p class="project-one-liner">${p.oneLiner}</p> <div class="problem"><p>${p.problem}</p></div>
          <div class="built"><p>${p.built}</p></div> <div class="tech-chips">${techSpans}</div>
          <div class="status">${p.statusChip}</div> <a href="/projects/${p.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}/" class="read-link">Read case study</a> </div> </div> `;
    }).join(''),
  },
  about: {
    title: `${siteData.name} — About`,
    eyebrow: 'About',
    h1: 'About Me',
    h1Sub: siteData.name || 'Nidhi Bharvad',
    pullQuote: `<p class="pull-quote">"Learning deeply. Building creatively. Exploring endlessly."</p>`,
    interestsChips: makeInterestChips(['Artificial Intelligence', 'Machine Learning and Deep Learning', 'Computer Vision', 'Large Language Models', 'Retrieval-Augmented Generation', 'Agentic AI']),
    educationRows: makeEducationRows(experienceData.education, experienceData.coursework),
    recognitionCards: `
      <div class="recognition-card"> <h3>${experienceData.recognition[0]?.title || 'INSPIRE Award'}</h3>
        <p>${experienceData.recognition[0]?.description || 'Girl Develop It Virtual Hackathon. Prototyped SafePulse'}</p> </div>
      <div class="recognition-card"> <h3>${experienceData.recognition[1]?.title || 'Google Cloud Generative AI Leader Track'}</h3>
        <p>${experienceData.recognition[1]?.description || 'Completed hands-on labs and guided learning modules'}</p> </div>
    `,
    lookingFor: `<div class="looking-for"> <h3>Looking for</h3> <p>AI/ML internships and jobs.</p> </div>`,
  },
  skills: {
    title: `${siteData.name} — Skills`,
    eyebrow: 'Skills',
    h1: 'Skills',
    h1Sub: 'My capabilities',
    skillGroups: `
      <div class="skill-groups"> ${skillsData.skillsGroups.map((group) => {
      const groupPills = group.skills.map(skill => ` <span class="pill ">${skill}</span>`).join(' ');
      return ` <div class="skill-group"> <div class="group-header">${group.name}</div> <div class="group-pills">${groupPills}</div> </div> `;
    }).join('') }</div>`,
    currentlyExploringNote: `<p class="note">Grouped by how I actually use them. No proficiency percentages.</p>`,
    howILearn: `<div class="how-i-learn"> <div class="learn-item"> <span class="step-number">1</span> <div class="learn-content"> <h4>Learn the idea first</h4> <p>Understand the core concept before diving into implementation.</p> </div> </div> <div class="learn-item"> <span class="step-number">2</span> <div class="learn-content"> <h4>Build a small working version</h4> <p>Create a minimal prototype to test the concept.</p> </div> </div> <div class="learn-item"> <span class="step-number">3</span> <div class="learn-content"> <h4>Write down what I learned</h4> <p>Document the approach and key takeaways.</p> </div> </div> </div>`,
  },
  experience: {
    title: `${siteData.name} — Experience`,
    eyebrow: 'Experience',
    h1: 'Experience',
    h1Sub: 'My journey',
    timelineItems: makeTimeline(experienceData),
  },
  contact: {
    title: `${siteData.name} — Contact`,
    eyebrow: 'Contact',
    h1: 'Get in touch',
    h1Sub: '',
    contactInfo: `
      <div class="contact-columns"> <div class="contact-left"> <h3>Get in touch</h3> <p>Open to AI/ML internships and jobs.</p> </div>
      <div class="contact-right"> ${siteData.email ? ` <div class="contact-row"> <span class="icon">📧</span> <span class="label">Email</span> <span class="value">${siteData.email}</span> </div>` : ''} ${siteData.github ? ` <div class="contact-row"> <span class="icon">↗</span> <span class="label">GitHub</span> <a href="${siteData.github}" rel="noopener noreferrer" class="value">${siteData.github}</a> </div>` : ''} ${siteData.linkedin ? ` <div class="contact-row"> <span class="icon">↗</span> <span class="label">LinkedIn</span> <a href="${siteData.linkedin}" rel="noopener noreferrer" class="value">${siteData.linkedin}</a> </div>` : ''} </div> </div> `,
  },
  404: {
    title: '404 — Not Found',
    eyebrow: '404',
    h1: 'Page not found',
    h1Sub: 'The page you are looking for does not exist.',
  },
};

// --- Generate a single page ---
function generatePage(configName) {
  const config = PAGE_CONFIGS[configName];
  if (!config) return null;

  // Read the page template
  let template;
  const templateMap = {
    home: 'home.html',
    projects: 'projects.html',
    about: 'about.html',
    skills: 'skills.html',
    experience: 'experience.html',
    contact: 'contact.html',
    404: '404.html',
  };

  const templateFile = templateMap[configName];
  if (templateFile) {
    template = fs.readFileSync(path.join(TEMPLATES_DIR, templateFile), 'utf-8');
  } else {
    template = '';
  }

  // Substitute simple placeholders - merge config values for template placeholders
  const subValues = {
    title: config.title,
    description: `${siteData.shortBio || ''} — ${configName}`,
    canonical: siteData.siteUrl || '/',
    ogTitle: config.title,
    ogDescription: siteData.shortBio || '',
    ogImage: '/assets/img/og-image.png',
    twitterCard: 'summary_large_image',
    // Merge config placeholders for the template
    ...config,
  };

  let result = substitute(template, subValues);

  return result;
}

// --- Main ---
async function main() {
  // Create directories
  if (!fs.existsSync(DIST_DIR)) {
    fs.mkdirSync(DIST_DIR, { recursive: true });
  }
  const distCssDir = path.join(DIST_DIR, 'css');
  if (!fs.existsSync(distCssDir)) {
    fs.mkdirSync(distCssDir, { recursive: true });
  }

  // Write tokens.css to src/css
  fs.writeFileSync(path.join(SRC_DIR, 'css', 'tokens.css'), tokensCss);
  // Copy to dist/css
  fs.copyFileSync(path.join(SRC_DIR, 'css', 'tokens.css'), path.join(distCssDir, 'tokens.css'));

  // Generate each page
  const pages = ['home', 'projects', 'about', 'skills', 'experience', 'contact'];

  for (const pageName of pages) {
    const html = generatePage(pageName);
    if (html) {
      const filename = `${pageName}.html`;
      let destPath;
      if (pageName === 'projects') {
        const projectsDir = path.join(DIST_DIR, 'projects');
        if (!fs.existsSync(projectsDir)) {
          fs.mkdirSync(projectsDir, { recursive: true });
        }
        destPath = path.join(projectsDir, 'index.html');
      } else if (pageName === '404') {
        destPath = path.join(DIST_DIR, '404.html');
      } else {
        destPath = path.join(DIST_DIR, filename);
      }
      fs.writeFileSync(destPath, html);
      console.log(`Generated: ${filename}`);
    }
  }

  // Generate project case study pages
  const projectDir = path.join(DIST_DIR, 'projects');
  if (!fs.existsSync(projectDir)) {
    fs.mkdirSync(projectDir, { recursive: true });
  }

  for (const proj of projectsData.projects) {
    const caseStudyHtml = makeCaseStudyPage(proj, siteData, projectsData);
    const caseStudyFilename = proj.title.toLowerCase().replace(/[^a-z0-9]/g, '-') + '.html';
    fs.writeFileSync(path.join(projectDir, caseStudyFilename), caseStudyHtml);
    console.log(`Generated case study: ${caseStudyFilename}`);
  }

  // Generate sitemap.xml
  function generateSitemap() {
    const baseUrl = siteData.siteUrl || '';
    const urls = ['', '/projects/', '/about/', '/skills/', '/experience/', '/contact/'];
    for (const proj of projectsData.projects) {
      const slug = proj.title.toLowerCase().replace(/[^a-z0-9]/g, '');
      urls.push(`/projects/${slug}/`);
    }
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  ${urls.map(u => `  <url><loc>${baseUrl}${u}</loc></url>`).join('\n  ')}\n</urlset>`;
    fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), xml);
  }

  // Generate robots.txt
  function generateRobots() {
    const baseUrl = siteData.siteUrl || '';
    const content = `User-agent: *\nAllow: /\nSitemap: ${baseUrl}sitemap.xml`;
    fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), content);
  }

  generateSitemap();
  generateRobots();

  reportBuild(strictMode);
  console.log('Build complete.');
}

// Check for --strict flag
const strictMode = process.argv.includes('--strict');

main().catch(err => { console.error(err); process.exit(1); });