import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Single-file build: dist/index.html opens straight from disk, with images and fonts inlined.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
})
