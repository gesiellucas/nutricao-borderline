import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  // Base path para GitHub Pages (altere 'nutricaoborderline' para o nome do seu repositório)
  base: process.env.GITHUB_ACTIONS ? '/nutricao-borderline/' : '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
