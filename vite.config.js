import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  plugins: [viteSingleFile()],
  build: { rollupOptions: { input: 'app.html' } }
});
