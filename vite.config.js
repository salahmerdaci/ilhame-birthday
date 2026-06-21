import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // GitHub Pages serves the site from /ilhame-birthday/
  base: command === 'build' ? '/ilhame-birthday/' : '/',
  server: {
    // honor the port assigned by the preview harness, if any
    port: Number(process.env.PORT) || 5173,
  },
}))
