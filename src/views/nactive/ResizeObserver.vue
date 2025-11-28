<template>
  <div>
    <h5>精准监听任意 DOM 宽高变化，图表自适应、虚拟滚动必备。</h5>
  </div>
</template>

<script setup lamge="ts">
import { getCurrentInstance } from 'vue'
const _this = getCurrentInstance().proxy
// const props = defineProps({})
// const emits = defineEmits()
console.log(_this)
new ResizeObserver(entries => {
  for (let entry of entries) {
    console.log(entry.contentRect)
  }
}).observe(_this.$el)
</script>

<style scoped lang="scss"></style>
