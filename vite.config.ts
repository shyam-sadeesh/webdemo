import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Build-output contract (see README "Build output"):
//   dist/app.js          -> ALL custom demo code, single file
//   dist/js/vendor.js     -> library code (React, etc.)
//   dist/css/*.css        -> pico.css (default styling) + custom styles
// Names are unhashed so the built demo is predictable to download and serve.
export default defineConfig({
  plugins: [react()],
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor'
        },
        entryFileNames: 'app.js',
        chunkFileNames: 'js/[name].js',
        assetFileNames: (info) =>
          info.name && info.name.endsWith('.css')
            ? 'css/[name][extname]'
            : 'assets/[name][extname]',
      },
    },
  },
})
