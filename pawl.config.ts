import { definePolicy } from '@santi020k/pawl'

export default definePolicy({
  extends: '@santi020k/pawl-policy',
  engine: 'biome',
  formatter: 'biome',
  overrides: [
    {
      // The deprecation notice is the one thing this package prints.
      files: ['src/index.ts'],
      rules: { 'no-console': 'off' }
    },
    {
      // The tests cover the deprecated function on purpose.
      files: ['tests/config.test.mjs'],
      rules: { '@typescript-eslint/no-deprecated': 'off' }
    },
    {
      // Sample files stand in for projects whose frameworks are not installed here.
      files: ['tests/fixtures/**'],
      rules: { 'import/no-extraneous-dependencies': 'off', 'import/no-unresolved': 'off' }
    }
  ]
})
