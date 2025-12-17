import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // For GitHub Pages: uncomment and set your repo name if deploying to a subdirectory
  // base: '/widget-test/',
})
