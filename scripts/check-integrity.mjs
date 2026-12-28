import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve('.');
const FORBIDDEN_STRINGS = ['butterfl', 'ResNet34', 'Government of India', 'graduate-level', 'Rowee', 'Rowie'];
const COLOUR_REGEX = /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})|rgb\s*\(|rgba\s*\(|hsl\s*\(/i;

function walkDir(dir, fileList = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === '.astro' || entry.name === 'dist') continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(fullPath, fileList);
    } else if (entry.isFile()) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

function hasBOM(content) {
  return content.startsWith('\uFEFF');
}

function hasNUL(content) {
  return content.includes('\0');
}

function hasCRLF(content) {
  return content.includes('\r\n');
}

function hasForbiddenStrings(content) {
  return FORBIDDEN_STRINGS.some(s => content.includes(s));
}

function hasColourLiteralsOutsideCSS(content, cssDir) {
  // Extract all CSS content from tokens.css
  let cssContent = '';
  try {
    const cssPath = path.join(cssDir, 'tokens.css');
    if (fs.existsSync(cssPath)) {
      cssContent = fs.readFileSync(cssPath, 'utf-8');
    }
  } catch {
    cssContent = '';
  }

  // Find all colour literals in the file content that are NOT inside CSS
  // Simple approach: check for patterns outside of CSS blocks
  const lines = content.split('\n');
  for (const line of lines) {
    // Skip lines that are inside CSS blocks (have property: value with :)
    // Check for colour patterns that are NOT in the CSS file
    const colourMatches = line.match(/#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})|rgb\s*\(|rgba\s*\(|hsl\s*\(/i);
    if (colourMatches) {
      // Check if this colour appears in the CSS file
      const inCSS = cssContent.includes(line.trim());
      if (!inCSS) {
        return true;
      }
    }
  }
  return false;
}

function checkFile(filePath, cssDir) {
  const ext = path.extname(filePath);
  
  // Skip non-text files
  if (ext !== '.astro' && ext !== '.html' && ext !== '.css' && ext !== '.js' && ext !== '.json') return true;
  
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
  
  // Check 4: Forbidden strings
  if (hasForbiddenStrings(content)) {
    console.error(`FORBIDDEN STRING: ${filePath}`);
    return false;
  }
  
  // Check 4: Colour literals outside CSS
  if (hasColourLiteralsOutsideCSS(content, cssDir)) {
    console.error(`COLOUR LITERAL OUTSIDE CSS: ${filePath}`);
    return false;
  }
  
  // Check 5: Required HTML elements in built pages
  if (ext === '.astro' || ext === '.html') {
    const lowerContent = content.toLowerCase();
    if (!lowerContent.includes('<title>')) {
      console.error(`MISSING <TITLE>: ${filePath}`);
      return false;
    }
    if (!lowerContent.includes('<h1>')) {
      console.error(`MISSING <H1>: ${filePath}`);
      return false;
    }
    if (!lowerContent.includes('<main>')) {
      console.error(`MISSING <MAIN>: ${filePath}`);
      return false;
    }
    if (!lowerContent.includes('<footer>')) {
      console.error(`MISSING <FOOTER>: ${filePath}`);
      return false;
    }
  }
  
  return true;
}

async function main() {
  const cssDir = path.join(ROOT, 'src', 'styles');
  const ignoredDirs = new Set(['node_modules', '.git', '.astro', 'dist']);
  
  // Walk the file tree
  const allFiles = walkDir(ROOT);
  
  let hasErrors = false;
  
  for (const filePath of allFiles) {
    // Skip the check-integrity.mjs script itself
    if (path.basename(filePath) === 'check-integrity.mjs') continue;
    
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
  console.error('CheckIntegreity fatal error:', err);
  process.exit(1);
});