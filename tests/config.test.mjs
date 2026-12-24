import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import { fileURLToPath } from 'node:url'

import { ESLint } from 'eslint'

import { ConfigOption, eslintConfig, OptionalOption, ReactConfigs, SettingOption } from '../dist/index.js'

const fixtures = fileURLToPath(new URL('./fixtures', import.meta.url))
const entry = new URL('../dist/index.js', import.meta.url).href
const { Astro, Expo, Next, React, Ts } = ConfigOption

const createLinter = (options, ...extra) =>
  new ESLint({
    cwd: fixtures,
    overrideConfig: [...eslintConfig(options), ...extra],
    overrideConfigFile: true
  })

// Each option lints a clean file, then the same path with code that must report one of its own rules.
const cases = [
  {
    name: 'JavaScript',
    options: {},
    file: 'js/price.js',
    code: 'export const isFree = (price) => price == 0\n',
    rule: 'eqeqeq'
  },
  {
    name: 'TypeScript',
    options: { config: [Ts] },
    file: 'ts/price.ts',
    code: 'export const read = (value: any): string => value\n',
    rule: '@typescript-eslint/no-explicit-any'
  },
  {
    name: 'React',
    options: { config: [React] },
    file: 'react/Counter.jsx',
    code: 'export const Save = () => <button>Save</button>\n',
    rule: 'react/button-has-type'
  },
  {
    name: 'Next.js',
    options: { config: [Next, Ts] },
    file: 'next/page.tsx',
    code: 'export const Logo = () => <img alt="Logo" src="/logo.png" />\n',
    rule: '@next/next/no-img-element'
  },
  {
    name: 'Astro',
    options: { config: [Astro] },
    file: 'astro/index.astro',
    code: '<p set:html="one" set:text="two" />\n',
    rule: 'astro/no-conflict-set-directives'
  },
  {
    name: 'Expo',
    options: { config: [Expo, Ts] },
    file: 'expo/App.tsx',
    code: 'export const { EXPO_PUBLIC_NAME } = process.env\n',
    rule: 'expo/no-env-var-destructuring'
  },
  {
    name: 'Vitest',
    options: { config: [Ts], optionals: [OptionalOption.Vitest] },
    file: 'vitest/price.test.ts',
    code: "import { it } from 'vitest'\n\nit('checks nothing', () => {})\n",
    rule: 'vitest/expect-expect'
  },
  {
    name: 'Stencil',
    options: { config: [Ts], optionals: [OptionalOption.Stencil] },
    file: 'stencil/price-tag.tsx',
    code: "import { Component } from '@stencil/core'\n\n@Component({ tag: 'st-price' })\nexport class PriceTag {}\n",
    rule: '@stencil-community/ban-prefix'
  },
  {
    name: 'Tailwind CSS',
    options: { config: [React], optionals: [OptionalOption.Tailwind] },
    file: 'tailwind/Card.jsx',
    code: 'export const Card = () => <div className="p-4 flex">Card</div>\n',
    rule: 'tailwindcss/classnames-order'
  },
  {
    name: 'MDX',
    options: { optionals: [OptionalOption.Mdx] },
    file: 'mdx/guide.mdx',
    code: '```js\nvar total = 1\n```\n',
    rule: 'no-var'
  },
  {
    name: 'Markdown',
    options: { optionals: [OptionalOption.Markdown] },
    file: 'markdown/guide.md',
    code: '# Guide\n\n### Install\n',
    rule: 'markdown/heading-increment'
  },
  // These two options only register the plugin, so a project turns the rules on itself.
  {
    name: 'i18next',
    options: { config: [React], optionals: [OptionalOption.I18next] },
    extra: { rules: { 'i18next/no-literal-string': 'error' } },
    file: 'i18next/title.jsx',
    code: 'export const Title = () => <h1>Pricing</h1>\n',
    rule: 'i18next/no-literal-string'
  },
  {
    name: 'CSpell',
    options: { optionals: [OptionalOption.Cspell] },
    extra: { rules: { '@cspell/spellchecker': 'error' } },
    file: 'cspell/label.js',
    code: "export const label = 'Pricng'\n",
    rule: '@cspell/spellchecker'
  }
]

let emptyFolder
const warnings = []

before(async () => {
  console.warn = message => warnings.push(message)
  emptyFolder = await mkdtemp(join(tmpdir(), 'eslint-config-santi020k-'))
})

after(() => rm(emptyFolder, { force: true, recursive: true }))

for (const { code, extra = {}, file, name, options, rule } of cases) {
  test(`${name} accepts clean code and reports ${rule}`, async () => {
    const eslint = createLinter(options, extra)
    const [clean] = await eslint.lintFiles([file])
    const [broken] = await eslint.lintText(code, { filePath: join(fixtures, file) })

    assert.deepEqual(clean.messages, [])
    assert.ok(
      broken.messages.some(({ ruleId }) => ruleId === rule),
      `expected ${rule}, got ${JSON.stringify(broken.messages)}`
    )
  })
}

test('every option has a case', () => {
  const covered = new Set(cases.flatMap(({ options }) => [...(options.config ?? []), ...(options.optionals ?? [])]))

  assert.deepEqual([...covered].sort(), [...Object.values(ConfigOption), ...Object.values(OptionalOption)].sort())
  assert.deepEqual(ReactConfigs, [React, Astro, Next, Expo])
})

test('every project type works in one config', async () => {
  const eslint = createLinter({ config: Object.values(ConfigOption) })
  const results = await eslint.lintFiles(['ts/price.ts', 'react/Counter.jsx', 'next/page.tsx', 'expo/App.tsx'])

  assert.deepEqual(
    results.flatMap(({ messages }) => messages.filter(({ fatal }) => fatal)),
    []
  )
})

test('loads in a folder without a .gitignore', () => {
  const script = `import(${JSON.stringify(entry)}).then(({ eslintConfig }) => eslintConfig({}).length)`
  const { status, stderr } = spawnSync(process.execPath, ['--input-type=module', '--eval', `await ${script}`], {
    cwd: emptyFolder,
    encoding: 'utf8'
  })

  assert.equal(status, 0, stderr)
})

test('the gitignore setting ignores what the project ignores', async () => {
  const eslint = new ESLint({
    overrideConfig: eslintConfig({ settings: [SettingOption.Gitignore] }),
    overrideConfigFile: true
  })

  assert.equal(await eslint.isPathIgnored('dist/index.js'), true)
  assert.equal(await eslint.isPathIgnored('src/index.js'), false)
})

test('the notice sends people straight to Pawl', () => {
  eslintConfig()

  assert.match(warnings.at(-1), /npx @santi020k\/pawl migrate --dry-run/)
  assert.doesNotMatch(warnings.at(-1), /eslint-config-basic/)
})
