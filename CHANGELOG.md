# Changelog

## 3.2.9

### Patch Changes

- Point to [Pawl](https://pawl.santi020k.com/guide/migrate/) in the deprecation notice, the README and the package details. The notice used to name `@santi020k/eslint-config-basic`, which is itself in maintenance mode.

- Load in a project without a `.gitignore`. Importing the package failed with `ENOENT` there, even when `SettingOption.Gitignore` was off.

- Fix `ConfigOption.Expo`, which always failed with `Cannot redefine plugin "import"`.

- Carry the rule list of `eslint-config-standard` inside the package. As a dependency, it asked for ESLint 8 and an old `eslint-plugin-n`, which made npm print peer warnings and install the wrong plugin version for Pawl.

- Stop setting `@typescript-eslint/indent`, which typescript-eslint 8 no longer has. It was off, so results stay the same, but it stopped Pawl after a migration.

- Raise the oldest accepted version of most dependencies to the newest release within the same major version. A project that already installs current versions gets the same rules at the same levels.

- Declare the Node.js versions the package really needs: 20.19 or later, 22.13 or later, or 24 and later. 3.2.8 also listed Node.js 18, but its `@eslint/compat` dependency already required this newer range.

- List `@eslint/eslintrc`, `@typescript-eslint/parser` and `@typescript-eslint/utils`, which the package already imported, so strict package managers can resolve them.

- Remove `eslint-plugin-sonarjs` and `cross-dirname`. No rule used them, and `eslint-plugin-sonarjs` brought in packages with known advisories.

## [3.2.8](https://github.com/santi020k/eslint-config-santi020k/compare/v3.2.7...v3.2.8) (2026-04-02)


### Bug Fixes

* deprecate package and point users to @santi020k/eslint-config-basic ([96fbe9a](https://github.com/santi020k/eslint-config-santi020k/commit/96fbe9a2c6cf99973a9aab8e58b98714886ae12d))



## [3.2.7](https://github.com/santi020k/eslint-config-santi020k/compare/v3.2.6...v3.2.7) (2026-02-05)


### Bug Fixes

* Update stylistic plugin configuration from 'recommended-flat' to 'recommended'. ([438bbc8](https://github.com/santi020k/eslint-config-santi020k/commit/438bbc80fee11449ce63b6231e45120bc37efad2))



## [3.2.6](https://github.com/santi020k/eslint-config-santi020k/compare/v3.2.5...v3.2.6) (2025-07-02)


### Bug Fixes

* **package.json:** update dependencies ([a637589](https://github.com/santi020k/eslint-config-santi020k/commit/a637589a26b7f4048b8238bc7b9823486168c721))



## [3.2.5](https://github.com/santi020k/eslint-config-santi020k/compare/v3.2.4...v3.2.5) (2025-05-09)


### Bug Fixes

* **package.json:** fix package.json license ([03d71e7](https://github.com/santi020k/eslint-config-santi020k/commit/03d71e7faaa68f9e39a4beadb4a94445375f660c))
* **package.json:** upgrade dependencies ([0a36d27](https://github.com/santi020k/eslint-config-santi020k/commit/0a36d2795bcc368e6d08e0438f2500a70432f78c))



## [3.2.4](https://github.com/santi020k/eslint-config-santi020k/compare/v3.2.3...v3.2.4) (2025-04-21)


### Bug Fixes

* **mdx.ts:** fix mdx config after upgrade the library ([b82d55c](https://github.com/santi020k/eslint-config-santi020k/commit/b82d55cc1e66a2f2670b1d4ece946460a45d65fd))
* **playground/*:** fix other playground configs ([9239b8d](https://github.com/santi020k/eslint-config-santi020k/commit/9239b8de691b41827a954750e417c8ce50e359f7))



