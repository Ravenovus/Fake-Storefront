import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
//import {reactRouter} from "@react-router/dev/vite";
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss(),
    //reactRouter(),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './tests/setup.js'
  }
})
