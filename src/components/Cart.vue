<template>
  <div class="drawer-cart">

    <!-- Новая кнопка -->
    <button class="switch-btn" @click="props.openHistory">Перейти в історію</button>

    <h2>Корзина</h2>

    <ul class="items" v-if="cart.items.length">
      <li v-for="it in cart.items" :key="it.id" class="item">
        <div class="info">
          <div class="name">{{ it.product.name }}</div>
          <div class="meta">{{ it.quantity }} × {{ it.product.price }} ₴</div>
        </div>
        <div class="actions">
          <button @click="removeOne(it.product.id)">Видалити одну</button>
        </div>
      </li>
    </ul>

    <div v-else class="none">Корзина порожня</div>

    <div class="checkout" v-if="cart.items.length">
      <div class="total">Разом: {{ total }} ₴</div>
      <button @click="checkout">Оформити покупку</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCart } from '@/stores/cart'
import { useHistory } from '@/stores/history'

const props = defineProps({
  openHistory: Function
})

const cart = useCart()
const history = useHistory()

const total = computed(() => cart.items.reduce((s,i) => s + i.product.price * i.quantity, 0))

function removeOne(id) { cart.removeOne(id) }

function checkout() {
  const order = {
    id: Date.now(),
    date: new Date().toISOString(),
    items: cart.items.map(i => ({ product: i.product, quantity: i.quantity }))
  }
  history.pushOrder(order)
  cart.clear()
}
</script>

<style>
.switch-btn {
  align-self: flex-end;
  margin-bottom: 8px;
  background: #eee;
  border: none;
  padding: 6px 10px;
  cursor: pointer;
  border-radius: 6px;
}

.drawer-cart { display:flex; flex-direction:column; height:100%; }
.items { flex:1; overflow-y:auto; }
.checkout { border-top:1px solid #eee; padding:12px; background:#fff; flex-shrink:0; }
.item { display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #eee; }
.none { color:#666; padding:16px; }
</style>
