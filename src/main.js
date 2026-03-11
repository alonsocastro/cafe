import { createApp } from 'vue'
import { MotionPlugin } from '@vueuse/motion'
import './style.css'
import Root from './Root.vue'
import router from './router'

const app = createApp(Root)
app.use(router)
app.use(MotionPlugin)
app.mount('#app')
