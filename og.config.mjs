import { definePresetConfig } from '@santi020k/og/presets'

// The GitHub social preview. Upload the PNG by hand: Settings, General, Social preview.
const cards = [
  {
    data: {
      badge: 'Retired',
      description: 'eslint-config-santi020k no longer gets new rules. Pawl can migrate your ESLint config.',
      title: 'Move to Pawl'
    },
    output: 'social-preview.png'
  }
]

export default definePresetConfig({
  cards,
  outputDirectory: 'docs/assets',
  preset: {
    brand: { domain: 'pawl.santi020k.com', logo: 'docs/assets/pawl.svg', name: 'eslint-config-santi020k' },
    theme: { accent: '#bcf34f', background: '#14231d', foreground: '#f1f6e8', muted: '#b9c9b4', panel: '#1d3028' },
    variant: 'product'
  }
})
