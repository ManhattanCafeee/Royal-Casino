<script setup lang="ts">
import { isArray } from 'lodash'
defineOptions({
    inheritAttrs: false,
})
defineProps<{
    loading?: boolean | boolean[]
    scroll?: boolean
}>()
import Collapse from '@/components/Collapse.vue';
</script>

<template>
    <div :class="[scroll ? 'overflow-auto' : undefined, 'size-full']">
        <VSpin :delay="500" :active="isArray(loading) ? loading.some((x) => x) : loading" tip="Loading..." inner />
        <slot name="header"></slot>
        <div :class="[$attrs.class, scroll ? undefined : 'size-full']">
            <slot>
                <Collapse />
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