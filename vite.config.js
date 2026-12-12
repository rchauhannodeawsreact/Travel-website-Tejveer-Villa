import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative URLs work when the build is served from a domain root (Wasmer)
  // or from GitHub Pages' repository subpath.
  base: './',
  plugins: [react()],
})
