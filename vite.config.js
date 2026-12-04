import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages needs the repository path. Netlify serves from the domain root.
  base: process.env.GITHUB_ACTIONS ? '/weather-by-aa/' : '/',
});
