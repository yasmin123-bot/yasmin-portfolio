import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://yasmin.dev',
  vite: {
    plugins: [tailwindcss()],
    // Allow the Manus preview domain to reach the dev server (development only).
    server: { allowedHosts: ['.manus.computer'] },
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
