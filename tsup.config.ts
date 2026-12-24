import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: 'esm',
  target: 'es2022',
  dts: true,
  clean: true,
  // The package only needs the rule list. As a dependency, its ESLint 8 peers made npm install old plugins.
  noExternal: ['eslint-config-standard'],
  skipNodeModulesBundle: true
})
