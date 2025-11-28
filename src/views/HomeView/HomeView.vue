<template>
  <div class="common-layout">
    <el-container>
      <el-header>
        <div class="header"></div>
      </el-header>
      <el-container>
        <el-aside width="200px">
          <aside-view></aside-view>
        </el-aside>
        <el-main>Main</el-main>
        <router-view></router-view>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import AsideView from './AsideView.vue'
</script>
<style>
.el-header {
  background: #daedf8;
}

.el-aside {
  /* background: #0fb8fb; */
  height: calc(100vh - 60px);
}
</style>
