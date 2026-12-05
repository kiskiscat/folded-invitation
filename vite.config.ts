import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
export default defineConfig({
  base: './',
  plugins: [vue()],
  server: { host: '127.0.0.1', port: 5312, strictPort: true },
  test: { include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx'] },
});
