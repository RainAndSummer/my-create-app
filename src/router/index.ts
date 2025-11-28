import { createRouter, createWebHashHistory, RouteRecordRaw } from "vue-router";

import HomeView from "../views/HomeView/HomeView.vue";
// import ResizeObserver from "@/views/nactive/ResizeObserver.vue";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "home",
    component: HomeView,
    children: [
      {
        path: "/about",
        name: "about",
        // route level code-splitting
        // this generates a separate chunk (about.[hash].js) for this route
        // which is lazy-loaded when the route is visited.
        component: () =>
          import(/* webpackChunkName: "about" */ "../views/AboutView.vue"),
      },
      {
        path: "/ResizeObserver",
        name: "ResizeObserver",
        component: () => import("../views/nactive/ResizeObserver.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

router.beforeEach((to: any, from: any, next: any) => {
  // console.log(to.path)
  console.log(to, from);
  next();
  // if (!['/about'].includes(to.path)) next()
});

export default router;
