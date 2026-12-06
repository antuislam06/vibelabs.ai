import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        kalcnote: resolve(__dirname, 'kalcnote-ai-pro.html'),
        vibesErp: resolve(__dirname, 'vibes-erp.html'),
        vibesRealEstateErp: resolve(__dirname, 'vibes-real-estate-erp.html'),
        services: resolve(__dirname, 'services.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
});
