#!/usr/bin/env node
// check-integrity.mjs - Integrity check for text files
import fs from 'fs';
import path from 'path';

const __dirname = path.dirname(new URL(import.meta.url).pathname);
const REPO_DIR = path.resolve('.');

// Tracked file extensions (for general text file checks)
const TEXT_EXTENSIONS = ['.html', '.css', '.js', '.mjs', '.json', '.xml', '.txt', '.md', '.svg'];

// Content file extensions (for banned string and Rowiee checks)
const CONTENT_FILE_EXTENSIONS = ['.html', '.json'];

// Check a single file for format issues
function checkFile(filePath) {
  let fail = false;
  const errors = [];

  // Read the file as UTF-8 text
  let content;
  try {
    content = fs.readFileSync(filePath, 'utf-8');
  } catch (e) {
    return { fail: true, errors: [`Cannot read file: ${filePath}`] };
  }

  // Check 1: Not empty
  if (content.length === 0) {
    fail = true;
    errors.push('File is empty');
  }

  // Check 2: No BOM (UTF-8 BOM is 0xEF 0xBB 0xBF)
  if (content.charCodeAt(0) === 0xEF && content.charCodeAt(1) === 0xBB && content.charCodeAt(2) === 0xBF) {
    fail = true;
    errors.push('File starts with BOM');
  }

  // Check 3: No NUL bytes
  if (content.includes('\0')) {
    fail = true;
    errors.push('File contains NUL bytes');
  }

  // Check 4: No CRLF (carriage return + line feed)
  if (content.includes('\r\n')) {
    fail = true;
    errors.push('File contains CRLF line endings');
  }

  // Check 5: No garbled sequences (replacement character indicates invalid UTF-8)
  if (/\uFFFD/.test(content)) {
    fail = true;
    errors.push('File contains replacement character (garbled UTF-8)');
  }

  // Determine if this is a content file (for banned string and Rowiee checks)
  const isContentFile = CONTENT_FILE_EXTENSIONS.includes(path.extname(filePath));

  // Check 7: Banned strings in content files only
  // These must not appear in HTML or data JSON files
  if (isContentFile) {
    const bannedStrings = [
      /butterfl/i,
      /ResNet34/i,
      /Government of India/i,
      /graduate-level/i,
    ];
    for (const banned of bannedStrings) {
      if (banned.test(content)) {
        fail = true;
        errors.push(`Banned string found`);
      }
    }
  }

  // Check 8: Wrong spellings of Rowiee in content files only
  // \bRowee\b matches "Rowee" as standalone word (not within "Rowiee")
  // \bRowie\b matches "Rowie" as standalone word (not within "Rowiee")
  if (isContentFile) {
    if (/\bRowee\b/i.test(content) || /\bRowie\b/i.test(content)) {
      fail = true;
      errors.push('Wrong spelling of Rowiee');
    }
  }

  return { fail, errors };
}

// Main check function
function main() {
  // Collect all tracked text files in the repo
  const trackedFiles = [];

  function collectFiles(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        collectFiles(fullPath);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name);
        if (TEXT_EXTENSIONS.includes(ext)) {
          trackedFiles.push(fullPath);
        }
      }
    }
  }

  collectFiles(REPO_DIR);

  // Also include the content data files
  const contentDir = path.join(REPO_DIR, 'content');
  if (fs.existsSync(contentDir)) {
    function collectContentFiles(dir) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          collectContentFiles(fullPath);
        } else if (entry.isFile()) {
          trackedFiles.push(fullPath);
        }
      }
    }
    collectContentFiles(contentDir);
  }

  // Also include templates
  const templatesDir = path.join(REPO_DIR, 'src', 'templates');
  if (fs.existsSync(templatesDir)) {
    function collectTemplates(dir) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          collectTemplates(fullPath);
        } else if (entry.isFile()) {
          const ext = path.extname(entry.name);
          if (TEXT_EXTENSIONS.includes(ext)) {
            trackedFiles.push(fullPath);
          }
        }
      }
    }
    collectTemplates(templatesDir);
  }

  // Run checks on each file
  let anyFail = false;
  const allErrors = [];

  for (const filePath of trackedFiles) {
    const result = checkFile(filePath);
    if (result.fail) {
      anyFail = true;
      allErrors.push({ file: filePath, errors: result.errors });
    }
  }

  // Also check built HTML pages for required elements
  const htmlFiles = trackedFiles.filter(f => path.extname(f) === '.html');

  for (const filePath of htmlFiles) {
    try {
      const content = fs.readFileSync(filePath, 'utf-8');

      // Check for <title>
      if (!content.includes('<title') && !content.includes('{{title}}')) {
        fail = true;
        allErrors.push({ file: filePath, errors: ['Missing <title> element'] });
      }

      // Check for exactly one <h1>
      const h1Matches = content.match(/<h1>/gi);
      if (!h1Matches || h1Matches.length !== 1) {
        fail = true;
        allErrors.push({ file: filePath, errors: ['Expected exactly one <h1>, found ' + (h1Matches ? h1Matches.length : 0) ] });
      }

      // Check for <main>
      if (!content.includes('<main') && !content.includes(' id="main"')) {
        fail = true;
        allErrors.push({ file: filePath, errors: ['Missing <main> element'] });
      }

      // Check for <footer>
      if (!content.includes('<footer') && !content.includes('</footer>')) {
        fail = true;
        allErrors.push({ file: filePath, errors: ['Missing <footer> element'] });
      }
    } catch (e) {}
  }

  // Report results
  if (anyFail) {
    console.error('=== INTEGRITY CHECK FAILED ===');
    for (const error of allErrors) {
      console.error(`File: ${error.file}`);
      for (const err of error.errors) {
        console.error(`  - ${err}`);
      }
    }
    process.exit(1);
  } else {
    console.log('=== INTEGRITY CHECK PASSED ===');
    console.log(`Checked ${trackedFiles.length} files.`);
    process.exit(0);
  }
}

main();