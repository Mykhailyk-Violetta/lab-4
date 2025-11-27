import { ref, computed } from 'vue'
import productsData from '@/data/products'

export default function useProducts() {
  const products = ref(productsData.map(p => ({ ...p })))
  const sortKey = ref(null)
  const sorted = computed(() => {
    if (!sortKey.value) return products.value
    return [...products.value].sort((a,b) => {
      if (sortKey.value === 'price-asc') return a.price - b.price
      if (sortKey.value === 'price-desc') return b.price - a.price
      if (sortKey.value === 'name') return a.name.localeCompare(b.name)
      return 0
    })
  })
  function setSort(key) {
    sortKey.value = key
  }
  return { products, sorted, setSort }
}
