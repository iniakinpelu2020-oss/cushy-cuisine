import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The cloud preview is served through a per-VM hostname, so allow only the
// host passed in at start-up rather than a blanket wildcard.
const previewHost = process.env.PREVIEW_HOST

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3009,
    allowedHosts: previewHost ? [previewHost] : [],
  },
  preview: {
    host: true,
    port: 3009,
    allowedHosts: previewHost ? [previewHost] : [],
  },
})
