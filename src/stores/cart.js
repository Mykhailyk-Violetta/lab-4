import { defineStore } from 'pinia'

export const useCart = defineStore('cart', {
  state: () => ({
    items: [] 
  }),
  actions: {
    add(product) {
      const found = this.items.find(i => i.product.id === product.id)
      if (found) found.quantity++
      else this.items.push({ id: Date.now() + Math.random(), product, quantity: 1 })
    },
    removeOne(productId) {
      const found = this.items.find(i => i.product.id === productId)
      if (!found) return
      found.quantity--
      if (found.quantity <= 0) {
        this.items = this.items.filter(i => i.product.id !== productId)
      }
    },
    clear() {
      this.items = []
    }
  }
})
