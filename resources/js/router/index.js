import { createRouter, createWebHistory } from "vue-router"

import Home from "../pages/Home.vue"
import Users from "../pages/User.vue"

const routes = [
    { path: "/", component: Home },
    { path: "/users", component: Users },

    // fallback route
    { path: "/:pathMatch(.*)*", redirect: "/" }
]

export default createRouter({
    history: createWebHistory(),
    routes
})
