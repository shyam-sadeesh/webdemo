import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Standalone build for offline / double-click use (e.g. unzip on Windows and open
// index.html directly). Everything — JS, CSS — is inlined into a single index.html,
// so there are NO external requests and NO ES-module loading, both of which the
// file:// protocol blocks. Output goes to dist-standalone/ and is zipped by
// `make zip`; the normal `make build` (dist/) split contract is left untouched.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  build: {
    outDir: 'dist-standalone',
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    rollupOptions: {
      output: { inlineDynamicImports: true },
    },
  },
})
