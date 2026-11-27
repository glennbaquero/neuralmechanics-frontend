import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const API_TARGET = process.env.API_PROXY_TARGET ?? 'http://localhost:4000';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Forward /api calls to the Express backend so the browser sees one origin.
    proxy: { '/api': { target: API_TARGET, changeOrigin: true } },
  },
  test: { environment: 'node' },
});
