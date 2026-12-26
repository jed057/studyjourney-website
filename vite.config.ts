import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        xuecheng: fileURLToPath(new URL('./xuecheng/index.html', import.meta.url)),
        parentCheck: fileURLToPath(new URL('./parent-check/index.html', import.meta.url)),
        skills: fileURLToPath(new URL('./skills/index.html', import.meta.url)),
      },
    },
  },
});
