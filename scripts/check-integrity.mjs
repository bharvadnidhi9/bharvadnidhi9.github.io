import fs from 'fs';
import path from 'path';

const ROOT = path.resolve('');

// Check that all pages have proper frontmatter
const pagesDir = path.join(ROOT, 'src', 'pages');
const pages = fs.readdirSync(pagesDir);

for (const page of pages) {
  const pagePath = path.join(pagesDir, page);
  const content = fs.readFileSync(pagePath, 'utf-8');
  
  // Check for basic structure
  if (!content.includes('---')) {
    console.error(`Warning: ${page} missing frontmatter --- markers`);
  }
}

// Check that tokens.css has the required palette colors
const tokensPath = path.join(ROOT, 'src', 'styles', 'tokens.css');
const tokensContent = fs.readFileSync(tokensPath, 'utf-8');

const requiredColors = ['--silver', '--taupe', '--mauve', '--clay', '--espresso'];
for (const color of requiredColors) {
  if (!tokensContent.includes(color)) {
    console.error(`Warning: Missing color ${color} in tokens.css`);
  }
}

// Check that Base.astro exists and BaseLayout.astro is deleted
const layoutsDir = path.join(ROOT, 'src', 'layouts');
const layoutFiles = fs.readdirSync(layoutsDir);
if (!layoutFiles.includes('Base.astro')) {
  console.error('Warning: Base.astro is missing');
}
if (layoutFiles.includes('BaseLayout.astro')) {
  console.error('Warning: BaseLayout.astro should be deleted');
}

// Verify projects.json has slug fields
const projectsPath = path.join(ROOT, 'src', 'data', 'projects.json');
const projectsContent = fs.readFileSync(projectsPath, 'utf-8');
const projects = JSON.parse(projectsContent);
const requiredSlugs = ['rowiee', 'safepulse', 'flood-segmentation', 'weight-space-programming'];
for (const slug of requiredSlugs) {
  const hasSlug = projects.projects.some(p => p.slug === slug);
  if (!hasSlug) {
    console.error(`Warning: Missing slug field for project with title: ${slug}`);
  }
}

console.log('Integrity check complete');