# Security policy

## Supported versions

No version of `@santi020k/eslint-config-santi020k` receives security updates. The package is retired, and it stays on
ESLint 9 and on plugins whose own dependencies have known advisories.

Move to [Pawl](https://pawl.santi020k.com/guide/migrate/). If you must keep a plain ESLint config, use
[`@santi020k/eslint-config-basic`](https://www.npmjs.com/package/@santi020k/eslint-config-basic).

## Known advisories

These remain in 3.2.9 because the fixed versions need a plugin replacement or a new major version, which would change
the results of existing projects. They affect linting on your machine and in CI, not the code you ship.

| Package     | Comes from                                            | Advisories                                                                                                                                         |
| ----------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `minimatch` | `eslint-plugin-vitest` (its last release)             | [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249), [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) |
| `parse5`    | `@stencil-community/eslint-plugin` (its last release) | [GHSA-wp8c-jm64-5g84](https://github.com/advisories/GHSA-wp8c-jm64-5g84)                                                                           |

## Reporting a vulnerability

Use [GitHub's private vulnerability reporting](https://github.com/santi020k/eslint-config-santi020k/security/advisories/new)
for a problem in this repository that no published advisory covers. Do not post exploit details in public.

Report a problem in a maintained package privately in its own repository:
[Pawl](https://github.com/santi020k/pawl/security/advisories/new) or
[eslint-config-basic](https://github.com/santi020k/eslint-config-basic/security/advisories/new).
