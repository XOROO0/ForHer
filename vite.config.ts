import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
export default defineConfig({
  base: './', plugins: [react(), tailwind()],
  build: { assetsInlineLimit: 200000, modulePreload: false, target:'es2020' },
  server: { host:'127.0.0.1' }
})
