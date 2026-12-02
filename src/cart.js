export function addToCart (products, cart, productId, quantity) {
  const product = products.find(item => item.id === productId)

  if (product === undefined) {
    throw new Error('商品不存在')
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error('数量必须是正整数')
  }

  let quantityInCart = 0

  for (const entry of cart) {
    if (entry.productId === productId) {
      quantityInCart += entry.quantity
    }
  }

  if (quantityInCart + quantity > product.availableQuantity) {
    throw new Error('库存不足')
  }
  cart.push({ productId, quantity, totalPrice: product.price * quantity })
}

export function calculateTotal (cart) {
  let total = 0

  for (const entry of cart) {
    total += entry.totalPrice
  }

  return total
}

export function checkout (products, cart) {
  if (cart.length === 0) {
    throw new Error('购物车为空')
  }

  const quantities = new Map()

  for (const entry of cart) {
    const quantity = quantities.get(entry.productId) ?? 0
    quantities.set(entry.productId, quantity + entry.quantity)
  }

  const purchases = []

  for (const [productId, quantity] of quantities) {
    const product = products.find(item => item.id === productId)

    if (product === undefined) {
      throw new Error('商品不存在')
    }

    if (quantity > product.availableQuantity) {
      throw new Error('库存不足')
    }

    purchases.push({ product, quantity })
  }

  const total = calculateTotal(cart)

  for (const { product, quantity } of purchases) {
    product.availableQuantity -= quantity
  }

  cart.length = 0
  return total
}