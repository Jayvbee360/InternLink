import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// vite.config.js
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/unisms-api': {
        target: 'https://unismsapi.com', // The base URL from your docs
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/unisms-api/, ''),
        secure: false,
      }
    }
  }
})
