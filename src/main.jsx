import './assets/main.scss'

import { createApp, reactive } from 'vue'
import { Home } from './views/Home.jsx'
import './components/ContextMenu'
import { App } from './App.jsx'
import { createRouter, createWebHistory } from 'vue-router'

export const UI = reactive({
    dark: false,
    user: { name: "John Doe", avatar: "https://i.pravatar.cc/300" },
    contextMenu: null,
    toasts: [],
    leftPanel: true,
})

export const ROUTES = [
    { path: '/', component: Home },
    { path: '/:pathMatch(.*)*', component: Home }
]

export const ROUTER = createRouter({
    history: createWebHistory(),
    routes: ROUTES
})

const app = createApp(App)
app.use(ROUTER)
app.mount('body')
