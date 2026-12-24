import { fixupPluginRules } from '@eslint/compat'
import type { ESLint } from 'eslint'
import testingLibrary from 'eslint-plugin-testing-library'
import pluginVitest from 'eslint-plugin-vitest'

const vitest = [
  {
    name: 'vitest',
    files: [
      'tests/**',
      '**/__tests__/**',
      '**/__mocks__/**',
      '**/test/**',
      '**/spec/**',
      '**/__spec__/**',
      '**/*.test.{js,ts,jsx,tsx}'
    ],
    plugins: {
      vitest: pluginVitest,
      'testing-library': fixupPluginRules({
        rules: testingLibrary.rules as ESLint.Plugin['rules']
      })
    },
    rules: {
      ...pluginVitest.configs.recommended.rules,
      'vitest/max-nested-describe': ['error', { max: 3 }],
      'vitest/expect-expect': [
        'error',
        {
          assertFunctionNames: ['expect', 'assert', 'should']
        }
      ]
    }
  }
]

export { vitest }
