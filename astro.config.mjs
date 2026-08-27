// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Su Netlify basta impostare SITE_URL per far puntare canonical, OG e sitemap
  // all'URL di anteprima; senza variabile resta il dominio definitivo.
  site: process.env.SITE_URL || 'https://www.promessawedding.it',
  trailingSlash: 'ignore',
  compressHTML: true,
  integrations: [
    sitemap({
      // /privacy è noindex: fuori dalla sitemap
      filter: (page) => !page.includes('/privacy'),
    }),
  ],
  image: {
    // le 23 foto originali sono da 6048×4024: nessun layout ne serve più di 1600px
    responsiveStyles: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
