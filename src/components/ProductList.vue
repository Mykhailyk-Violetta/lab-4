<template>
  <div>
    <Header />
    <div class="controls">
      <select @change="onSort($event.target.value)">
        <option value="">За замовчуванням</option>
        <option value="price-asc">Ціна ▲</option>
        <option value="price-desc">Ціна ▼</option>
        <option value="name">Назва</option>
      </select>
    </div>
    <transition-group name="list" tag="div" class="grid">
      <ProductCard
        v-for="p in sorted"
        :key="p.id"
        :product="p"
        @add="addToCart"
      />
    </transition-group>
  </div>
</template>

<script setup>
import ProductCard from './ProductCard.vue'
import useProducts from '@/composables/useProducts'
import { useCart } from '@/stores/cart'
const { sorted, setSort } = useProducts()
const cart = useCart()
function onSort(key) { setSort(key) }
function addToCart(product) { cart.add(product) }
</script>

<style>
.grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(220px,1fr)); gap:16px; padding:16px; }
.list-enter-from, .list-leave-to { opacity:0; transform: translateY(8px); }
.list-enter-active, .list-leave-active { transition: all 300ms; }
</style>
