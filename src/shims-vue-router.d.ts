declare module 'vue-router' {
  import type { Component } from 'vue'

  export interface RouteMeta {
    title?: string
    requiresAuth?: boolean
    [key: string]: any
  }

  export interface RouteRecordRaw {
    path: string
    name?: string
    component?: Component
    children?: RouteRecordRaw[]
    meta?: RouteMeta
  }

  export interface RouterHistory {
    // 历史记录相关方法
  }

  export function createRouter(options: { history: RouterHistory; routes: RouteRecordRaw[] }): any

  export function createWebHistory(base?: string): RouterHistory
  export function createWebHashHistory(base?: string): RouterHistory
  export function createMemoryHistory(base?: string): RouterHistory

  export type Router = any
}
