import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base path so deployment works seamlessly on both GitHub Pages subpaths and Vercel root
export default defineConfig({
  plugins: [react()],
  base: './',
});
