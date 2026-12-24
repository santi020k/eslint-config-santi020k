/** Project types. Next, Expo and Astro also turn on the React rules. */
export enum ConfigOption {
  Ts = 'ts',
  React = 'react',
  Next = 'next',
  Expo = 'expo',
  Astro = 'astro'
}

/** Extra plugins that are off until a project asks for them. */
export enum OptionalOption {
  Cspell = 'cspell',
  Tailwind = 'tailwind',
  Vitest = 'vitest',
  I18next = 'i18next',
  Mdx = 'mdx',
  Markdown = 'markdown',
  Stencil = 'stencil'
}

/** Settings that apply to the whole ESLint run. */
export enum SettingOption {
  Gitignore = 'gitignore'
}

/** Project types that include the React rules. */
export const ReactConfigs: ConfigOption[] = [
  ConfigOption.React,
  ConfigOption.Astro,
  ConfigOption.Next,
  ConfigOption.Expo
]

export interface EslintConfig {
  config?: ConfigOption[]
  optionals?: OptionalOption[]
  settings?: SettingOption[]
}
