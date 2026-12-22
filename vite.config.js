import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: true,
    // Two pages: the home (index.html) and the detailed record in ES/EN/FR
    // (trayectoria/index.html, the React app with the project files).
    rollupOptions: { input: { inicio: 'index.html', trayectoria: 'trayectoria/index.html' } },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.js'],
    include: ['tests/unit/**/*.test.{js,jsx}'],
  },
});
