import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react()],
    build: {
      outDir: 'dist', // Explicitly tell EdgeOne to look for the 'dist' folder
    },
    define: {
      // This ensures process.env.API_KEY is available in your code
      'process.env.API_KEY': JSON.stringify(env.API_KEY)
    }
  }
})