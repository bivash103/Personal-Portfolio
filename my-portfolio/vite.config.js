import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    ["Poppins", "sans-serif"],
    tailwindcss(),
  ],
})