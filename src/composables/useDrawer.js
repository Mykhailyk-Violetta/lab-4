import { ref } from 'vue'

const cartRef = ref(null)
const historyRef = ref(null)

function registerCart(r) {
  cartRef.value = r
}
function registerHistory(r) {
  historyRef.value = r
}

function openCart() {
  cartRef.value?.open?.()
}
function closeCart() {
  cartRef.value?.close?.()
}

function openHistory() {
  historyRef.value?.open?.()
}
function closeHistory() {
  historyRef.value?.close?.()
}

function switchToHistory() {
  closeCart()
  openHistory()
}
function switchToCart() {
  closeHistory()
  openCart()
}

export default function useDrawer() {
  return {
    registerCart,
    registerHistory,
    openCart,
    closeCart,
    openHistory,
    closeHistory,
    switchToHistory,
    switchToCart
  }
}
