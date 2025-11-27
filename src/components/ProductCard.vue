<template>
  <div class="card" @mouseenter="hover = true" @mouseleave="hover = false">
    <div class="content">
      <h3 v-tooltip="{min:20}">{{ product.name }}</h3>
      <p class="desc">{{ product.description }}</p>
      <div class="bottom">
        <div class="price">{{ product.price }} ₴</div>
        <button @click="addToCart" :class="{ clicked: clicked }">Додати в корзину</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCart } from '@/stores/cart'

const props = defineProps({ product: Object })
const cart = useCart()

const hover = ref(false)
const clicked = ref(false)

function addToCart() {
  cart.add(props.product)
  clicked.value = true
  setTimeout(() => clicked.value = false, 200)
}
</script>

<style>
.card { padding:12px; border:1px solid #eee; border-radius:12px; display:flex; align-items:stretch; transition: transform 220ms ease, box-shadow 220ms ease; background:#fff; cursor:pointer; }
.card:hover { transform: translateY(-6px) scale(1.02); box-shadow: 0 8px 22px rgba(0,0,0,0.08); }
.content { display:flex; flex-direction:column; gap:8px; width:100%; }
h3 { margin:0; font-size:16px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.desc { margin:0; font-size:13px; color:#555; min-height:34px; }
.bottom { display:flex; justify-content:space-between; align-items:center; margin-top:auto; }
.price { font-weight:700; }
button { padding:6px 10px; border-radius:8px; border:1px solid #0a6; background:transparent; cursor:pointer; transition: transform 150ms ease, background 150ms ease; }
button.clicked { transform: scale(1.2); background:#0a6; color:#fff; }
</style>
