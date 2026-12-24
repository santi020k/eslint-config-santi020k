import { fixupConfigRules } from '@eslint/compat'
import type { TSESLint } from '@typescript-eslint/utils'
import { flatCompat } from '../../utils/flat-compat.ts'
import { rules } from './rules.ts'

const expoConfig = [
  ...fixupConfigRules(flatCompat.extends('expo')),
  {
    name: 'custom-expo',
    rules
  }
] as TSESLint.FlatConfig.ConfigArray

export { expoConfig }
