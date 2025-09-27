import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/lakeside-hotel/',  // 👈 Add this for GitHub Pages
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:9192', // your Spring Boot backend
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '') // remove /api prefix
      }
    }
  }
})
