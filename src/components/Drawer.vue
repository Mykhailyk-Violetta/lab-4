<template>
  <div>
    <div v-if="isOpen" class="overlay" @click="close"></div>
    <transition name="drawer">
      <div v-if="isOpen" class="drawer">
        <button class="close" @click="close">✕</button>
        <div class="drawer-content">
          <slot></slot>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, defineExpose } from 'vue'

const isOpen = ref(false)

function open() { isOpen.value = true }
function close() { isOpen.value = false }

defineExpose({ open, close })
</script>

<style>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.3);
  z-index: 998;
}
.drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: 360px;
  height: 100%;
  background: #fff;
  box-shadow: -4px 0 16px rgba(0,0,0,0.15);
  z-index: 999;
  display: flex;
  flex-direction: column;
  padding: 16px;
}
.drawer-content { flex:1; overflow-y:auto; }
.close { align-self:flex-end; border:none; background:transparent; font-size:20px; cursor:pointer; margin-bottom:8px; }
.drawer-enter-from, .drawer-leave-to { transform: translateX(100%); }
.drawer-enter-to, .drawer-leave-from { transform: translateX(0%); }
.drawer-enter-active, .drawer-leave-active { transition: transform 0.3s ease; }
</style>
