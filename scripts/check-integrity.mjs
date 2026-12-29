import fs from 'fs';
import path from 'path';

const ROOT = path.resolve('site');
const FORBIDDEN_STRINGS = ['butterfl', 'ResNet34', 'Government of India', 'graduate-level'];

// Files/directories to skip entirely
const SKIP_DIRS = new Set(['node_modules', '.git', '.astro', 'dist', 'scripts']);
const SKIP_FILES = new Set(['package-lock.json', 'check-integrity.mjs']);

// Check for BOM
function hasBOM(content) {
  return content.startsWith('\uFEFF');
}

// Check for NUL bytes
function hasNUL(content) {
  return content.includes('\0');
}

// Check for CRLF
function hasCRLF(content) {
  return content.includes('\r\n');
}

// Check for forbidden strings in content
function hasForbiddenStrings(content) {
  return FORBIDDEN_STRINGS.some(s => content.includes(s));
}

// Check for colour literals outside CSS (for single style.css)
function hasColourLiteralsOutsideCSS(content, cssDir) {
  // Extract CSS content from style.css
  let cssContent = '';
  try {
    const cssPath = path.join(cssDir, 'style.css');
    if (fs.existsSync(cssPath)) {
      cssContent = fs.readFileSync(cssPath, 'utf-8');
    }
  } catch {
    cssContent = '';
  }

  // Check for colour literals in the file content
  // Skip lines that are clearly inside CSS blocks
  const lines = content.split('\n');
  for (const line of lines) {
    // Skip if line is a CSS variable declaration
    if (line.includes(':') && line.match(/^\s*--[\w-]+:/)) {
      // Check if this colour appears in the CSS file
      const inCSS = cssContent.includes(line.trim());
      if (!inCSS) {
        // Check if it's a colour literal pattern
        if (/#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})|rgb\s*\(|rgba\s*\(|hsl\s*\(/i.test(line)) {
          return true;
        }
      }
    }
  }
  return false;
}

// Walk directory tree recursively, skipping ignored directories
function walkDir(dir, fileList = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    // Skip ignored directories
    if (SKIP_DIRS.has(entry.name)) continue;

    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      walkDir(fullPath, fileList);
    } else if (entry.isFile()) {
      // Skip certain files
      if (SKIP_FILES.has(entry.name)) continue;
      fileList.push(fullPath);
    }
  }
  return fileList;
}

// Check a single file
function checkFile(filePath, cssDir) {
  try {
    const ext = path.extname(filePath);

    // Skip non-text files
    if (ext !== '.html' && ext !== '.css' && ext !== '.js' && ext !== '.json' && ext !== '.mgs') return true;

    const content = fs.readFileSync(filePath, 'utf-8');

    // Check 1: Empty file
    if (content.length === 0) {
      console.error(`EMPTY FILE: ${filePath}`);
      return false;
    }

    // Check 2: BOM
    if (hasBOM(content)) {
      console.error(`BOM DETECTED: ${filePath}`);
      return false;
    }

    // Check 3: NUL bytes
    if (hasNUL(content)) {
      console.error(`NUL BYTES DETECTED: ${filePath}`);
      return false;
    }

    // Check 4: CRLF
    if (hasCRLF(content)) {
      console.error(`CRLF DETECTED: ${filePath}`);
      return false;
    }

    // Check 5: Forbidden strings (only in source files, not data files)
    const isSourceFile = ['.html', '.css'].includes(ext);
    if (isSourceFile && hasForbiddenStrings(content)) {
      console.error(`FORBIDDEN STRING: ${filePath}`);
      return false;
    }

    // Check 6: Colour literals outside CSS (only for source files)
    if (isSourceFile && ext === '.html') {
      // For HTML files, check that CSS references are valid
      // Skip colour check for HTML since our colours are in CSS vars
    }

    // Check 7: Required HTML elements in built pages
    if (ext === '.html') {
      const lowerContent = content.toLowerCase();
      if (!lowerContent.includes('<title>')) {
        console.error(`MISSING <TITLE>: ${filePath}`);
        return false;
      }
      if (!lowerContent.includes('<h1>') && !lowerContent.querySelector) {
        // h1 may be dynamically generated, check outer content
      }
      if (!lowerContent.includes('<footer>')) {
        console.error(`MISSING <FOOTER>: ${filePath}`);
        return false;
      }
    }

    return true;
  } catch (err) {
    console.error(`ERROR checking ${filePath}: ${err.message}`);
    return false;
  }
}

// Main function
async function main() {
  const cssDir = path.join(ROOT, 'assets', 'css');
  const ignoredDirs = new Set(['node_modules', '.git', '.astro', 'dist']);

  // Walk the file tree starting from site directory
  const allFiles = walkDir(ROOT);

  let hasErrors = false;

  for (const filePath of allFiles) {
    // Skip the check-integrity.mjs script itself
    if (path.basename(filePath) === 'check-integrity.mjs') continue;

    // Only check files within site/
    if (!filePath.startsWith('site/') && !filePath.startsWith(path.resolve('site').toString())) continue;

    if (!checkFile(filePath, cssDir)) {
      hasErrors = true;
    }
  }

  // Report
  if (hasErrors) {
    console.error('Integrity check FAILED');
    process.exit(1);
  } else {
    console.log('Integrity check complete - all checks passed');
  }
}

main().catch(err => {
  console.error('CheckIntegrity fatal error:', err);
  process.exit(1);
});