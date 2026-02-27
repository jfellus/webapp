import './assets/main.scss'

import { createApp } from 'vue'
import { Home } from './views/Home.jsx'
import { App } from './App.jsx'
import { createRouter, createWebHistory } from 'vue-router'

export const routes = [
    {
        path: '/',
        component: Home
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

const app = createApp(App)

app.use(router)

app.mount('#app')
