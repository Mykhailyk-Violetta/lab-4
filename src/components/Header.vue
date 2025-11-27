<template>
  <header style="display:flex; gap:10px; align-items:center; padding:10px; background:#eee; position:sticky; top:0; z-index:10">
    <h1>Магазин</h1>
    <button @click="cartDrawer.open()">Корзина</button>
    <button @click="historyDrawer.open()">Історія</button>
  </header>
</template>

<script setup>
defineProps({
  cartDrawer: Object,
  historyDrawer: Object
})
</script>
