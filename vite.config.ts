import { defineConfig } from 'vite'
import preact from '@preact/preset-vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [preact()],
  define: {
    'process.env.NODE_ENV': '"development"'
  },
  build: {
    minify: false,
    cssMinify: false,
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/src/util/via/')) {
            return 'via';
          }
        },
      },
    },
  }
})
