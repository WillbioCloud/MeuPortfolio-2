import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  server: { port: 3000, watch: { ignored: ['**/.taste-skill/**'] } },
  plugins: [react()],
});
