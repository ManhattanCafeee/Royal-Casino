<script setup lang="ts">
import Layout from '@/components/Layout.vue'

defineOptions({
  inheritAttrs: false,
})
defineProps<{
  loading?: boolean | boolean[]
  scroll?: boolean
}>()
</script>

<template>
  <Layout />
</template>
<style scoped></style>
<style>
body {
  display: flex;
  flex-direction: row;

  align-items: flex-start;
  justify-content: flex-start;
}
</style>
