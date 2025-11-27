<template>
  <div class="drawer-history">

    <!-- Новая кнопка -->
    <button class="switch-btn" @click="props.openCart">До корзини</button>

    <h2>Історія покупок</h2>
    <div v-if="history.orders.length === 0" class="none">Немає покупок</div>
    <ul v-else class="orders">
      <li v-for="o in history.orders" :key="o.id" class="order">
        <div class="order-header">
          <div class="date">{{ formatDate(o.date) }}</div>
          <div class="order-id">№ {{ o.id }}</div>
        </div>
        <ul class="order-items">
          <li v-for="it in o.items" :key="it.product.id" class="order-item">
            <span class="item-name">{{ it.product.name }}</span>
            <span class="item-meta">{{ it.quantity }} × {{ it.product.price }} ₴</span>
          </li>
        </ul>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useHistory } from '@/stores/history'

const props = defineProps({
  openCart: Function
})

const history = useHistory()

function formatDate(d) {
  return new Date(d).toLocaleString()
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

.none { color:#666; padding:16px; }
.orders { list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:14px; }
.order { border:1px solid #eee; padding:12px; border-radius:8px; background:#fafafa; }
.order-header { display:flex; justify-content:space-between; margin-bottom:8px; font-size:13px; color:#444; }
.order-items { list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:6px; }
.order-item { display:flex; justify-content:space-between; }
.item-name { font-weight:600; }
.item-meta { color:#555; }
</style>
