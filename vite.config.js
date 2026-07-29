import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',          // for username.github.io (root)
  // base: '/repo-name/',  // if deploying to username.github.io/repo-name
})