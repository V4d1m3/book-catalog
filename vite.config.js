/*import { defineConfig } from 'vite'

export default defineConfig({
  root: 'src',
  // Use src/public as public directory so icons end up in dist/assets/*
  publicDir: 'public',
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name].[ext]',
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js'
      }
    }
  }
})*/
import { defineConfig } from 'vite'

export default defineConfig({
  root: 'src',
  publicDir: 'public',
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // JS files go to root
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        // Assets (icons) go to assets folder
        assetFileNames: 'assets/[name].[ext]'
      }
    }
  },
  // This inlines CSS into the HTML via <style> tags
  css: {
    devSourcemap: true
  }
})