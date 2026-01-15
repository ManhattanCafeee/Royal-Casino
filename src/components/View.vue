<script setup lang="ts">
import { isArray } from 'lodash'
import { Spin as VSpin } from 'vexip-ui'

defineOptions({
  inheritAttrs: false,
})
defineProps<{
  loading?: boolean | boolean[]
  scroll?: boolean
}>()
</script>

<template>
  <div :class="[scroll ? 'overflow-auto' : undefined, 'size-full']">
    <VSpin
      :delay="500"
      :active="isArray(loading) ? loading.some((x) => x) : loading"
      tip="Loading..."
      inner
    />
    <slot name="header"></slot>
    <div :class="[$attrs.class, scroll ? undefined : 'size-full']">
      <slot></slot>
    </div>
    <slot name="modals"></slot>
    <slot name="drawers"></slot>
    <slot name="footer"></slot>
  </div>
</template>
