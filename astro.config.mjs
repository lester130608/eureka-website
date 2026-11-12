// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// English lives at the root (/admissions) and Spanish under /es (/es/admissions).
// Pages keep the URLs of the previous Vue site. Only the misspelled /theraphy is redirected.
export default defineConfig({
  site: 'https://www.theeurekaacademy.com',
  redirects: {
    '/theraphy': '/therapy',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
