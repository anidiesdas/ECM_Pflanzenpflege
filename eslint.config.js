import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'
import globals from 'globals'

/**
 * ESLint Flat Config.
 * - ESLint prüft Code-Qualität (Bugs, Anti-Patterns).
 * - Prettier kümmert sich ausschließlich um Formatierung
 *   ("skip-formatting" schaltet alle kollidierenden Stilregeln ab).
 */
export default [
  {
    name: 'app/ignores',
    ignores: ['dist/**', 'coverage/**', 'node_modules/**'],
  },

  js.configs.recommended,
  ...pluginVue.configs['flat/recommended'],

  {
    name: 'app/globals',
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser },
    },
  },

  {
    name: 'app/node-files',
    files: ['*.config.js', 'tests/**/*.js'],
    languageOptions: { globals: { ...globals.node } },
  },

  {
    name: 'app/rules',
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'vue/multi-word-component-names': 'off',
      'vue/component-api-style': ['error', ['script-setup']],
      'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],
      'vue/require-default-prop': 'off',
    },
  },

  {
    // Architektur-Leitplanke: Models & Services müssen frameworkfrei bleiben.
    name: 'app/pure-js-layers',
    files: ['src/models/**/*.js', 'src/services/**/*.js', 'src/data/**/*.js'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['vue', 'vue-router', 'pinia', '@/stores/*', '@/components/*', '@/views/*'],
              message:
                'models/, services/ und data/ müssen 100 % frameworkfrei sein (siehe docs/ARCHITECTURE.md).',
            },
          ],
        },
      ],
    },
  },

  skipFormatting,
]
