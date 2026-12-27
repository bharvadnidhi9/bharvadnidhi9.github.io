// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  site: 'https://bharvadnidhi9.github.io',
})