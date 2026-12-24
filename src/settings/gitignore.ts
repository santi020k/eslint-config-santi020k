import { join } from 'node:path'

import { includeIgnoreFile } from '@eslint/config-helpers'

/** Reads the project's `.gitignore`. Only call this when the setting is on: the file may not exist. */
export const gitignore = () => [includeIgnoreFile(join(process.cwd(), '.gitignore'))]
