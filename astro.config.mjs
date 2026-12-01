import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://lyq-123-lab.github.io',
  base: '/blog-astro',
  build: {
    format: 'directory',
  },
});
