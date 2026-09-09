import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Change this to match your GitHub repo name exactly
  // e.g. github.com/chintan-za/training-logbook → '/training-logbook/'
  base: '/training-logbook/',
})
