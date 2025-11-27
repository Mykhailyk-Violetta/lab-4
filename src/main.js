import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import './index.css'
import tooltip from './directives/tooltip'
import clickOutside from './directives/clickOutside'

const pinia = createPinia()

const app = createApp(App)
app.use(pinia)
app.use(router)
app.directive('tooltip', tooltip)
app.directive('click-outside', clickOutside)
app.mount('#app')
