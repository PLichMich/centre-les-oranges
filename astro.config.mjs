// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // URL officielle indispensable pour générer les liens du sitemap et les balises canoniques
  site: 'https://www.centrelesoranges.be',

  // Ajout de l'intégration sitemap
  integrations: [
    sitemap()
  ],

  // Les redirections 301 sont gérées au niveau edge via public/_redirects (Cloudflare Pages)

  // ==========================================
  // CONFIGURATION VITE & TAILWIND
  // ==========================================
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        usePolling: true,
        interval: 100
      }
    }
  }
});
