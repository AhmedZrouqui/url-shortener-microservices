// @ts-check

import eslint from '@eslint/js';
import prettierConfig from 'eslint-config-prettier';
import importX from 'eslint-plugin-import-x';
import n from 'eslint-plugin-n';
import promisePlugin from 'eslint-plugin-promise';
import security from 'eslint-plugin-security';
import vitest from 'eslint-plugin-vitest';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // 1. ---- Global Ignores ----
  // By default, ESLint will ignore node_modules and .git.
  // We also add our build, cache, and coverage directories.
  {
    ignores: [
      'dist/',
      '.turbo/',
      'coverage/',
      'eslint.config.js',
      'prettier.config.js',  // Add config files to ignores
      'vitest.config.js',
      '*.config.js',  // Ignore all config files
    ],
  },

  // 2. ---- Core ESLint & TypeScript Rules ----
  // These apply to ALL .ts, .tsx, .js, etc. files
  eslint.configs.recommended, // 'eslint:recommended'
  ...tseslint.configs.strictTypeChecked, // Strictest TS rules, requires 'project'
  ...tseslint.configs.stylisticTypeChecked, // TS stylistic rules

  {
    languageOptions: {
      parserOptions: {
        // This is crucial! Tells TS-ESLint where to find your tsconfig.json
        project: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // 3. ---- Node.js Rules ----
  // Best practices for Node.js environment
  n.configs['flat/recommended-module'], // Assumes ESM

  // 4. ---- Promise Rules ----
  // Manually configure eslint-plugin-promise
  {
    plugins: {
      // @ts-expect-error - Plugin type incompatibility with ESLint flat config
      promise: promisePlugin,
    },
    rules: {
      'promise/always-return': 'error',
      'promise/no-return-wrap': 'error',
      'promise/param-names': 'error',
      'promise/catch-or-return': 'error',
      'promise/no-native': 'off',
      'promise/no-nesting': 'warn',
      'promise/no-promise-in-callback': 'warn',
      'promise/no-callback-in-promise': 'warn',
      'promise/avoid-new': 'off',
      'promise/no-new-statics': 'error',
      'promise/no-return-in-finally': 'warn',
      'promise/valid-params': 'warn',
    },
  },

  // 5. ---- Security Rules ----
  // Catches common security vulnerabilities
  security.configs.recommended,

  // 6. ---- Import Rules (eslint-plugin-import-x) ----
  // This section ensures your path aliases ('#/*') work correctly.
  {
    plugins: {
      'import-x': importX,
    },
    settings: {
      // This is the magic for resolving your path aliases!
      'import-x/resolver-next': [
        createTypeScriptImportResolver({
          alwaysTryTypes: true,
          project: './tsconfig.json',
        }),
      ],
    },
    rules: {
      // Import-x recommended rules
      ...importX.configs.recommended.rules,
      ...importX.configs.typescript.rules,

      // Enforce a consistent import order
      'import-x/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
          pathGroups: [
            // Make sure your internal aliases are treated as 'internal'
            {
              pattern: '#/**',
              group: 'internal',
              position: 'after',
            },
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
        },
      ],
      // Forbid imports that don't resolve
      'import-x/no-unresolved': 'error',
    },
  },

  // 7. ---- Vitest Rules ----
  // This block *only* applies to your test files.
  {
    files: [
      'src/**/*.test.ts',
      'src/**/*.spec.ts',
      'tests/**/*.ts',
    ],
    plugins: {
      vitest,
    },
    rules: {
      ...vitest.configs.recommended.rules,
      // You can add overrides here, e.g.:
      'vitest/expect-expect': 'error',
    },
  },

  // 8. ---- Custom Rule Overrides ----
  // Put any specific rule changes here.
  {
    rules: {
      // Console warnings instead of errors (useful for debugging)
      'no-console': 'warn',
      
      // Allow process.exit in specific cases (can be refined per file)
      'n/no-process-exit': 'warn',
      
      // Allow template expressions with numbers
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        {
          allowNumber: true,
          allowBoolean: true,
        },
      ],
      
      // React prop-types not needed with TypeScript
      'react/prop-types': 'off',
    },
  },

  // 9. ---- Prettier Integration ----
  // This MUST be the last item. It disables all stylistic rules
  // from other plugins that conflict with Prettier.
  prettierConfig,
);