import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps every URL relative, so the build works from any folder
// (a Bluehost subfolder, a preview host, or a file share).
export default defineConfig({
  base: './',
  plugins: [react()],
});
