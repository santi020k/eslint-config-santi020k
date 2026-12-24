import type { TSESLint } from '@typescript-eslint/utils'

/**
 * Points repeated plugin namespaces at the copy that `registered` already loads.
 *
 * ESLint refuses a second, different object under the same namespace, and `eslint-config-expo` brings its own
 * wrappers for plugins that the JavaScript, React and TypeScript rules register first.
 */
export const reusePlugins = (
  configs: TSESLint.FlatConfig.ConfigArray,
  registered: TSESLint.FlatConfig.ConfigArray
): TSESLint.FlatConfig.ConfigArray => {
  const known: TSESLint.FlatConfig.Plugins = Object.assign({}, ...registered.map(({ plugins }) => plugins))

  return configs.map(config =>
    config.plugins
      ? {
          ...config,
          plugins: Object.fromEntries(
            Object.entries(config.plugins).map(([name, plugin]) => [name, known[name] ?? plugin])
          )
        }
      : config
  )
}
