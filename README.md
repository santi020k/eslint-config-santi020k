<p align="center">
  <a href="https://pawl.santi020k.com/guide/migrate/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/santi020k/eslint-config-santi020k/main/docs/assets/readme/hero-dark.svg">
      <img src="https://raw.githubusercontent.com/santi020k/eslint-config-santi020k/main/docs/assets/readme/hero-light.svg" alt="eslint-config-santi020k is retired. Continue with Pawl." width="1200" height="360">
    </picture>
  </a>
</p>

<h1 align="center">@santi020k/eslint-config-santi020k</h1>

> **This package is retired. Move to [Pawl](https://pawl.santi020k.com/).**
>
> Pawl reads your current ESLint config, keeps the rules it can carry over, and records existing findings in a baseline so
> your first run passes. Preview it without changing a file:
>
> ```sh
> npx @santi020k/pawl migrate --dry-run
> ```

<p align="center">
  <a href="#move-to-pawl">Move to Pawl</a> ·
  <a href="https://pawl.santi020k.com/guide/migrate/">Migration guide</a> ·
  <a href="https://github.com/santi020k/pawl">Pawl on GitHub</a> ·
  <a href="#if-you-still-use-this-package">Reference for existing projects</a>
</p>

## Move to Pawl

You need Node.js 22.18 or later and an `eslint.config.*` file. If you use the `Vitest` option, move to TypeScript 6 first,
because Pawl installs a Vitest plugin that needs it. Commit your work, then run these from the project root:

```sh
# 1. Update to 3.2.9. Older versions set a rule that stops Pawl after the migration
npm install --save-dev eslint@9 @santi020k/eslint-config-santi020k@3.2.9

# 2. Preview what Pawl keeps and what it leaves out
npx @santi020k/pawl migrate --dry-run

# 3. Write the policy, install the tools and record existing findings in a baseline
npx @santi020k/pawl migrate

# 4. Remove this package and the copy of your old config, then check the project
npm uninstall @santi020k/eslint-config-santi020k
rm eslint.config.before-pawl.js
npx --no pawl check
```

Read `.pawl/migration.md` before you commit. It lists what Pawl kept, what its formatter now does and what needs a
decision from you.

### If you must keep a plain ESLint config

[`@santi020k/eslint-config-basic`](https://github.com/santi020k/eslint-config-basic) is an ESLint 10 flat config in
maintenance mode. New work goes into Pawl, so choose it only when you cannot add another tool.

## If you still use this package

Version 3.2.9 is the last planned release. It works with ESLint 9 only and no longer receives new rules, dependency
updates or security fixes. Pin the exact version:

```sh
npm install --save-dev --save-exact eslint@9 @santi020k/eslint-config-santi020k@3.2.9
```

```js
// eslint.config.js
import { ConfigOption, eslintConfig, OptionalOption } from '@santi020k/eslint-config-santi020k'

export default [
  ...eslintConfig({
    config: [ConfigOption.React, ConfigOption.Ts],
    optionals: [OptionalOption.Vitest]
  })
]
```

| Option      | Values                                                                                    | Notes                                                                                           |
| ----------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `config`    | `ConfigOption`: `Ts`, `React`, `Next`, `Astro`, `Expo`                                    | `Next`, `Astro` and `Expo` include the React rules. JavaScript rules are always on.             |
| `optionals` | `OptionalOption`: `Vitest`, `Tailwind`, `Stencil`, `Mdx`, `Markdown`, `Cspell`, `I18next` | `Tailwind` needs Tailwind CSS 3. `Cspell` and `I18next` only add the plugin; turn on its rules. |
| `settings`  | `SettingOption`: `Gitignore`                                                              | Skips the files your `.gitignore` lists.                                                        |

See the [changelog](CHANGELOG.md) for 3.2.9 and the [security policy](SECURITY.md) for the advisories that remain.

## Development

Use Node.js 22 and pnpm. `pnpm test` builds the package and lints a sample file with every option.

```sh
pnpm install
quality hooks install
quality check
```

[AGENTS.md](AGENTS.md) explains what a retired package may still change and how a maintainer starts a release.

## License

[MIT](LICENSE) © [Santiago Molina](https://santi020k.com)
