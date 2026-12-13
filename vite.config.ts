import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Repositório trapporomeu.github.io: o site fica na raiz, então base '/'.
export default defineConfig({
  base: '/',
  plugins: [react()],
});
