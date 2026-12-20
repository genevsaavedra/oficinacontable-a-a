import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración mínima de Vite: solo activa React.
export default defineConfig({
  base: '/oficinacontable-a-a/',
  plugins: [react()],
})
