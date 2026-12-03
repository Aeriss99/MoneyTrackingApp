import { createRouter, createWebHashHistory } from "vue-router";
import { useAuthStore } from "../stores/auth.js";

const routes = [
  { path: "/", name: "Login", component: () => import("../views/LoginView.vue") },
  { path: "/dashboard", name: "Dashboard", component: () => import("../views/DashboardView.vue") },
];

const router = createRouter({
  // Tetap pakai hash history, tapi passing BASE_URL agar aman di sub-folder
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
});

// Dashboard hanya untuk user yang sudah login; user yang sudah login langsung ke dashboard.
router.beforeEach((to) => {
  const auth = useAuthStore();
  if (to.name === "Dashboard" && !auth.user) return { name: "Login" };
  if (to.name === "Login" && auth.user) return { name: "Dashboard" };
});

export default router;
