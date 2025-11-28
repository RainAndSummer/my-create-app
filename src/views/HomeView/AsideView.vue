<template>
  <el-row class="tac">
    <el-col :span="24">
      <h5 class="mb-2">Default colors</h5>
      <el-menu
        default-active="$route.path"
        class="el-menu-vertical-demo"
        :router="true"
        @open="handleOpen"
        @close="handleClose"
      >
        <div v-for="item in menu" :key="item.index">
          <el-sub-menu v-if="item.children" :index="item.path">
            <template #title>
              <component
                :is="item.icon"
                style="width: 1em; height: 1em; margin-right: 8px"
              />
              {{ item.title }}
            </template>
            <el-menu-item
              v-for="child in item.children"
              :key="child.index"
              :index="child.path"
            >
              {{ child.title }}
            </el-menu-item>
          </el-sub-menu>
          <el-menu-item v-if="!item.children" :index="item.path">
            <component
              :is="item.icon"
              style="width: 1em; height: 1em; margin-right: 8px"
            />
            {{ item.title }}
          </el-menu-item>
        </div>
        <div></div>
      </el-menu>
    </el-col>
  </el-row>
</template>

<script lang="ts" setup>
import { reactive, createApp } from "vue";
import {
  Document,
  Menu as IconMenu,
  Location,
  Setting,
} from "@element-plus/icons-vue";

const app = createApp({});

interface Menu {
  index: string;
  icon?: any;
  title: string;
  path?: string;
  children?: Array<Menu>;
}
const menu = reactive<Array<Menu>>([
  {
    index: "1",
    icon: Document,
    title: "Navigator One",
    children: [
      {
        index: "1-1",
        title: "ResizeObserver",
        path: "/ResizeObserver",
      },
      {
        index: "1-2",
        title: "IntersectionObserver",
        path: "/IntersectionObserver",
      },
      {
        index: "1-3",
        title: "item three",
        path: "/1-2",
      },
    ],
  },
  {
    index: "2",
    icon: Location,
    title: "Navigator Two",
    children: [
      {
        index: "2-1",
        title: "item one",
        path: "/2-1",
      },
      {
        index: "2-2",
        title: "item two",
        path: "/2-2",
      },
      {
        index: "2-3",
        title: "item three",
        path: "/2-3",
      },
    ],
  },
  {
    index: "3",
    icon: Setting,
    title: "Navigator Three",
    path: "/about",
  },
]);

const handleOpen = (key: string, keyPath: string[]) => {
  console.log(key, keyPath);
};
const handleClose = (key: string, keyPath: string[]) => {
  console.log(key, keyPath);
};
</script>
