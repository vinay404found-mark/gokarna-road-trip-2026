import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/gokarna-road-trip-2026/',
  plugins: [react(), tailwindcss()],
})
