import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the built files work on GitHub Pages (username.github.io/repo-name/)
export default defineConfig({
  base: './',
  plugins: [react()],
});
