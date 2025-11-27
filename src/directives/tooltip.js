export default {
  mounted(el, binding) {
    const minLen = binding.value?.min || 20
    function mouseEnter() {
      const text = (el.textContent || '').trim()
      if (text.length < minLen) return
      const tip = document.createElement('div')
      tip.className = 'custom-tooltip'
      tip.textContent = text
      document.body.appendChild(tip)
      const rect = el.getBoundingClientRect()
      tip.style.position = 'fixed'
      tip.style.left = rect.left + 'px'
      tip.style.top = rect.bottom + 8 + 'px'
      el.__tip = tip
    }
    function mouseLeave() {
      if (el.__tip) {
        el.__tip.remove()
        el.__tip = null
      }
    }
    el.addEventListener('mouseenter', mouseEnter)
    el.addEventListener('mouseleave', mouseLeave)
    el.__cleanup = () => {
      el.removeEventListener('mouseenter', mouseEnter)
      el.removeEventListener('mouseleave', mouseLeave)
    }
  },
  unmounted(el) {
    if (el.__cleanup) el.__cleanup()
    if (el.__tip) el.__tip.remove()
  }
}
