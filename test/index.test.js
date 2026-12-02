import { beforeEach, expect, it } from 'vitest'
import { addToCart, calculateTotal, checkout } from '../src/cart.js'

let products
let cart

beforeEach(() => {
  products = [
    { id: 1, name: '笔', description: '黑色圆珠笔', price: 3, availableQuantity: 10 },
    { id: 2, name: '笔记本', description: '横线本', price: 8, availableQuantity: 5 }
  ]
  cart = []
})

it('加购两支笔，记录数量和小计，结账前库存仍是 10', () => {
  addToCart(products, cart, 1, 2)

  expect(cart).toEqual([
    { productId: 1, quantity: 2, totalPrice: 6 }
  ])
  expect(products[0].availableQuantity).toBe(10)
})

it('拒绝不存在的商品，购物车保持为空', () => {
  expect(() => addToCart(products, cart, 99, 2)).toThrow('商品不存在')
  expect(cart).toEqual([])
})

it('拒绝单次超过库存的加购', () => {
  expect(() => addToCart(products, cart, 1, 11)).toThrow('库存不足')
  expect(cart).toEqual([])
  expect(products[0].availableQuantity).toBe(10)
})

it.each([0, -1, 1.5, NaN, Infinity, '2'])(
  '拒绝非法数量 %s，购物车保持为空',
  quantity => {
    expect(() => addToCart(products, cart, 1, quantity)).toThrow('数量必须是正整数')
    expect(cart).toEqual([])
  }
)

it('累计数量超过库存时，保留第一次加购', () => {
  addToCart(products, cart, 1, 6)

  expect(() => addToCart(products, cart, 1, 5)).toThrow('库存不足')
  expect(cart).toEqual([
    { productId: 1, quantity: 6, totalPrice: 18 }
  ])
  expect(products[0].availableQuantity).toBe(10)
})

it('累计数量等于库存时允许加购，两次加购分别记为一项', () => {
  addToCart(products, cart, 1, 6)
  addToCart(products, cart, 1, 4)

  expect(cart).toEqual([
    { productId: 1, quantity: 6, totalPrice: 18 },
    { productId: 1, quantity: 4, totalPrice: 12 }
  ])
  expect(products[0].availableQuantity).toBe(10)
})

it('空购物车总价为 0', () => {
  expect(calculateTotal(cart)).toBe(0)
})

it('购物车总价等于各项小计之和', () => {
  addToCart(products, cart, 1, 2)
  addToCart(products, cart, 2, 1)

  expect(calculateTotal(cart)).toBe(14)
  expect(cart).toHaveLength(2)
})

it('空购物车无法结账，库存保持原样', () => {
  expect(() => checkout(products, cart)).toThrow('购物车为空')
  expect(products.map(product => product.availableQuantity)).toEqual([10, 5])
  expect(cart).toEqual([])
})

it('成功结账返回总价，按累计数量扣库存，并清空购物车', () => {
  addToCart(products, cart, 1, 2)
  addToCart(products, cart, 1, 1)
  addToCart(products, cart, 2, 1)

  expect(checkout(products, cart)).toBe(17)
  expect(products.map(product => product.availableQuantity)).toEqual([7, 4])
  expect(cart).toEqual([])
})

it('结账时库存已不足，整笔结账失败，保留购物车和现有库存', () => {
  addToCart(products, cart, 1, 2)
  addToCart(products, cart, 2, 4)
  products[1].availableQuantity = 3

  expect(() => checkout(products, cart)).toThrow('库存不足')
  expect(products.map(product => product.availableQuantity)).toEqual([10, 3])
  expect(cart).toEqual([
    { productId: 1, quantity: 2, totalPrice: 6 },
    { productId: 2, quantity: 4, totalPrice: 32 }
  ])
})