import type { TSESLint } from '@typescript-eslint/utils'

import { astroConfig, expoConfig, jsConfig, nextConfig, reactConfig, tsConfig } from './configs/index.ts'
import { cspell, i18next, markdown, mdx, stencil, tailwind, vitest } from './optionals/index.ts'
import { ConfigOption, type EslintConfig, OptionalOption, ReactConfigs, SettingOption } from './options.ts'
import { gitignore } from './settings/gitignore.ts'
import { reusePlugins } from './utils/reuse-plugins.ts'

/**
 * Builds the ESLint flat config for the chosen project types and plugins.
 *
 * @deprecated This package is retired. Move to Pawl: https://pawl.santi020k.com/guide/migrate/
 */
const eslintConfig = ({
  config = [],
  optionals = [],
  settings = []
}: EslintConfig = {}): TSESLint.FlatConfig.ConfigArray => {
  console.warn(
    '[DEPRECATED] @santi020k/eslint-config-santi020k is retired. Move to Pawl:\n' +
      '  npx @santi020k/pawl migrate --dry-run\n' +
      '  https://pawl.santi020k.com/guide/migrate/'
  )

  const base: TSESLint.FlatConfig.ConfigArray = [
    ...jsConfig,
    ...(config.some(option => ReactConfigs.includes(option)) ? reactConfig : []),
    ...(config.includes(ConfigOption.Ts) ? tsConfig : []),
    ...(config.includes(ConfigOption.Next) ? nextConfig : []),
    ...(config.includes(ConfigOption.Astro) ? astroConfig : [])
  ]

  return [
    ...(settings.includes(SettingOption.Gitignore) ? gitignore() : []),
    ...base,
    ...(config.includes(ConfigOption.Expo) ? reusePlugins(expoConfig, base) : []),
    ...(optionals.includes(OptionalOption.Cspell) ? cspell : []),
    ...(optionals.includes(OptionalOption.Tailwind) ? tailwind : []),
    ...(optionals.includes(OptionalOption.Vitest) ? vitest : []),
    ...(optionals.includes(OptionalOption.I18next) ? i18next : []),
    ...(optionals.includes(OptionalOption.Stencil) ? stencil : []),
    ...(optionals.includes(OptionalOption.Mdx) ? mdx : []),
    ...(optionals.includes(OptionalOption.Markdown) ? markdown : [])
  ]
}

export { ConfigOption, eslintConfig, OptionalOption, ReactConfigs, SettingOption }
