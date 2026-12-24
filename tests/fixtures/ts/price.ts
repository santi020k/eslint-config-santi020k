interface Item {
  price: number
}

const isFree = ({ price }: Item): boolean => price === 0

export { isFree }
