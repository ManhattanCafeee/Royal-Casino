<script setup lang="ts">
import { reactive } from 'vue'

// 在 typescript 时可以使用辅助函数来帮助类型推导
import { defineTableColumns } from 'vexip-ui'

const currentYear = new Date().getFullYear()

const columns = reactive(
    defineTableColumns([
        {
            name: 'UserName',
            key: 'firstName',
            maxWidth: 200,
        },
        {
            name: 'TEL',
            key: 'lastName',
            maxWidth: 200,
        },
        {
            name: 'FavGame',
            key: 'job',
            accessor: row => row.job,
            formatter: job => `Good ${job}`,
            width: '15%',
        },
        {
            name: 'Signup Date',
            key: 'age',
            formatter: age => `${age} (${currentYear - age})`,
            width: '10%',
            minWidth: 120,
        },
        {
            name: 'MoneyEarned',
            key: 'email',
        },
    ]),
)



const data = reactive(
    Array.from({ length: 5 }, (_, index) => {
        return {
            id: index + 1,
            firstName: `User******* ${index}`,
            lastName: `13***** ${index}`,
            company: `Company ${index}`,
            job: `Job ${index}`,
            age: 20 + index,
            email: `${index}USD`,
            address: `Address ${index}`,
        }
    }),
)
</script>

<template>
    <Table :columns="columns" :data="data" :width="1000"></Table>
</template>
