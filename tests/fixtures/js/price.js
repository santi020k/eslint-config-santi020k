const isFree = ({ price }) => price === 0

const label = ({ price }) => {
  if (isFree({ price })) return 'free'

  return 'paid'
}

export { isFree, label }
