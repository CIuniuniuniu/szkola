import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
export default defineConfig({
  plugins: [react()],
  test: { environment: 'jsdom', globals: true, setupFiles: './src/setupTests.js', coverage: { include: ['src/App.jsx', 'src/components/*.jsx', 'src/utils/grades.js'], exclude: ['**/*.test.*'] } }
})
