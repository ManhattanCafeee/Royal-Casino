<script setup lang="ts">
import { isArray } from 'lodash'
import Card_2_0 from '@/components/Card_2_0.vue';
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
        <VSpin :delay="500" :active="isArray(loading) ? loading.some((x) => x) : loading" tip="Loading..." inner />
        <slot name="header"></slot>
        <div :class="[$attrs.class, scroll ? undefined : 'size-full']">
            <slot class="p-4">
                <Card_2_0 />
            </slot>
        </div>
        <slot name="modals"></slot>
        <slot name="drawers"></slot>
        <slot name="footer"></slot>
    </div>
</template>
<style scoped>
.size-full {
    display: flex;
    flex-direction: column;

    padding: 3%;
}
</style>