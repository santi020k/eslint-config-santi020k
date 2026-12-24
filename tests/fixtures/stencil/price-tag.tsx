import { Component, Prop } from '@stencil/core'

@Component({ tag: 'shop-price' })
export class PriceTag {
  /** The price to show. */
  @Prop() readonly price!: number

  render() {
    return this.price
  }
}
