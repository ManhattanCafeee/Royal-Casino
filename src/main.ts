import './assets/main.css'
import 'virtual:uno.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { install } from 'vexip-ui'
import 'vexip-ui/css/index.css'

import App from './App.vue'
import router from '@/router/index.ts'

const app = createApp(App)

app.use(install)
app.use(createPinia())
app.use(router)

app.mount('#app')
