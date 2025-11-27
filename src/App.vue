<template>
  <Header :cartDrawer="cartDrawer" :historyDrawer="historyDrawer" />

  <router-view />

  <Drawer ref="cartDrawer">
    <Cart :openHistory="() => historyDrawer.value.open()" />
  </Drawer>

  <Drawer ref="historyDrawer">
    <HistoryContent :openCart="() => cartDrawer.value.open()" />
  </Drawer>
</template>

<script setup>
import { ref } from 'vue'
import Header from './components/Header.vue'
import Drawer from './components/Drawer.vue'
import Cart from './components/Cart.vue'
import HistoryContent from './components/HistoryContent.vue'

const cartDrawer = ref(null)
const historyDrawer = ref(null)
</script>
