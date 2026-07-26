import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      'sb-1naztbajta0t.vercel.run' // Görselde engellenen host adı
    ]
  }
})
