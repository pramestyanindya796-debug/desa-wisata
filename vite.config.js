import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/desa-wisata/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})