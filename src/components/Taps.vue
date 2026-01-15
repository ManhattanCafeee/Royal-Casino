<script setup lang="ts">
import { ref } from 'vue'

const active = ref('SERVER1')
</script>

<template>
    <Tabs v-model:active="active" card>
        <TabPanel label="SERVER1">
            <p>No Known Issues On Current Server</p>
        </TabPanel>
        <TabPanel label="SERVER2">
            <p>No Known Issues On Current Server</p>
        </TabPanel>
        <TabPanel label="SERVER3">
            <p>No Known Issues On Current Server</p>
        </TabPanel>
    </Tabs>
</template>

<style scoped>
.vxp-tabs {
    max-width: 500px;
}
</style>
