import { createInterface } from 'node:readline/promises'
import { stdin, stdout } from 'node:process'
import { addToCart, calculateTotal, checkout } from './cart.js'

const products = [
  { id: 1, name: '笔', description: '黑色圆珠笔', price: 3, availableQuantity: 10 },
  { id: 2, name: '笔记本', description: '横线本', price: 8, availableQuantity: 5 },
  { id: 3, name: '橡皮', description: '白色橡皮', price: 2, availableQuantity: 6 }
]

const cart = []
const terminal = createInterface({ input: stdin, output: stdout })

try {
  while (true) {
    console.log('\n商品列表')

    for (const product of products) {
      console.log(
        `${product.id}. ${product.name}（${product.description}）` +
        `  ¥${product.price}  库存 ${product.availableQuantity}`
      )
    }

    console.log(`购物车当前总价 ¥${calculateTotal(cart)}`)
    const input = (await terminal.question('输入商品 ID，或输入 checkout 结账、exit 退出 > ')).trim()

    if (input === 'exit') {
      console.log('已退出')
      break
    }

    if (input === 'checkout') {
      let total

      try {
        total = checkout(products, cart)
      } catch (error) {
        console.log(error.message)
        continue
      }

      console.log(`结账成功，应付 ¥${total}`)
      break
    }

    if (!/^\d+$/.test(input)) {
      console.log('请输入有效的商品 ID、checkout 或 exit')
      continue
    }

    const productId = Number(input)
    const quantityInput = (await terminal.question('请输入购买数量 > ')).trim()
    const quantity = /^\d+$/.test(quantityInput) ? Number(quantityInput) : NaN

    try {
      addToCart(products, cart, productId, quantity)
      console.log(`已加入购物车，当前总价 ¥${calculateTotal(cart)}`)
    } catch (error) {
      console.log(error.message)
    }
  }
} finally {
  terminal.close()
}