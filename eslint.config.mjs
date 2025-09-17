// @ts-check

import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  {
    ignores: [
      'generated/',
      'dist/',
    ],
  },
  eslint.configs.recommended,
  tseslint.configs.recommended,
//   Conjunto de regras mais rígidas, ao ativar os dois, desativar o de cima
//   tseslint.configs.strict,
//   tseslint.configs.stylistic,
);