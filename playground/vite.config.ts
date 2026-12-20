import { defineConfig } from 'vite';

export default defineConfig({
  root: import.meta.dirname,
  // Served from https://hubertkubiak.github.io/wolacz/
  base: '/wolacz/',
  // Reuse the logo and banner from the repo
  publicDir: '../assets',
  build: {
    outDir: '../dist-playground',
    emptyOutDir: true,
  },
});
