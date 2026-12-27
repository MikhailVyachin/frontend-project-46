import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['**/__tests__/**/*.js', '**/*.test.js'],
    coverage: {
      provider: 'v8',
      exclude: ['**/node_modules/**', '**/bin/**', '**/__tests__/**'],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
});