import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(), 
    nodePolyfills()
  ],
  optimizeDeps: {
    // This is the key to fixing the "shims" error
    exclude: ['vite-plugin-node-polyfills']
  }
})