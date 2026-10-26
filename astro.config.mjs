import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sota-hirose-portfolio.manafy753.chatgpt.site',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
