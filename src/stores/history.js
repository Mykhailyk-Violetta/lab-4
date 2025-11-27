import { defineStore } from 'pinia'

export const useHistory = defineStore('history', {
  state: () => ({
    orders: []
  }),
  actions: {
    pushOrder(order) {
      this.orders.unshift(order)
    }
  }
})
