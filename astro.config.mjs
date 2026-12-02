import { defineConfig } from 'astro/config';

// GitHub Pages serves this repo under /Case_book/. Vercel serves it at the root.
const onVercel = !!process.env.VERCEL;

export default defineConfig({
  site: onVercel ? 'https://case-book-mauve.vercel.app' : 'https://meeth10.github.io',
  base: onVercel ? '/' : '/Case_book',
});
