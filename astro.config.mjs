import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://factoryshedquote.com',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  // Scripts stay in files so the security header can refuse inline code.
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});
