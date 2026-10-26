import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sota-hirose-portfolio.vercel.app',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
