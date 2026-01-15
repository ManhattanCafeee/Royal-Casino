<script setup lang="ts">
import Rollplay from '@/components/Rollplay.vue'
import Table from '@/components/Table.vue'
import View from '@/components/View.vue'
import Rollplay_active from '@/components/Roallplay_active.vue'
</script>

<template>
  <View class="p-4 flex flex-col">
    <Rollplay class="m-4 ml-50" />

    <Rollplay_active class="m-4" />
    <Table class="mt-10 ml-10" />
  </View>
</template>
