import { fixupConfigRules } from '@eslint/compat'
import { flatCompat } from '../utils/flat-compat.ts'

const i18next = [...fixupConfigRules(flatCompat.plugins('i18next'))]

export { i18next }
