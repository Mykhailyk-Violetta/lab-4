export default {
  mounted(el, binding) {
    function handler(e) {
      if (!el.contains(e.target)) binding.value(e)
    }
    document.addEventListener('click', handler)
    el.__clickOutside = handler
  },
  unmounted(el) {
    document.removeEventListener('click', el.__clickOutside)
  }
}
