import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  build: {
    target: 'es2020',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        admin: resolve(__dirname, 'admin.html'),
      },
      output: {
        manualChunks: {
          psv: [
            '@photo-sphere-viewer/core',
            '@photo-sphere-viewer/markers-plugin',
            '@photo-sphere-viewer/virtual-tour-plugin',
            '@photo-sphere-viewer/gyroscope-plugin',
            '@photo-sphere-viewer/visible-range-plugin',
          ],
        },
      },
    },
  },
});
