import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss({
      config: {
        theme: {
          extend: {
            colors: {
              primary: "#1E40AF", // custom blue
              secondary: "#9333EA", // custom purple
            },
            fontFamily: {
              sans: ["Inter", "sans-serif"],
            },
          },
        },
      },
    }),
  ],
})
