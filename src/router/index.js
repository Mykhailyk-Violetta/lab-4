import { createRouter, createWebHistory } from 'vue-router'
import ProductList from '@/components/ProductList.vue'
import Cart from '@/components/Cart.vue'
import History from '@/components/History.vue'

const routes = [
  { path: '/', name: 'Головна', component: ProductList },
  { path: '/cart', name: 'Корзина', component: Cart },
  { path: '/history', name: 'Історія', component: History }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
