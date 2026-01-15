<script setup lang="ts">
import { ChartPie, City, EnvelopesBulk, Marker, S, User } from '@vexip-ui/icons'

import type { MenuOptions } from 'vexip-ui'
import { ref } from 'vue'

import Wallets from '@/views/Wallets.vue'
import Statu from '@/views/Statu.vue'
import Users from '@/views/Users.vue'
import Defut from '@/views/Defut.vue'

const user = {
  name: 'NULL',
  email: 'NULL',
}

const menus: MenuOptions[] = [
  {
    label: '1',
    name: 'GAMBLE',
    icon: EnvelopesBulk,
    children: [
      { label: '1-1', name: 'BlackJack' },
      { label: '1-2', name: 'Baccarat' },
      { label: '1-3', name: 'SicBo' },
    ],
  },
  {
    label: '2',
    name: 'Wallet',
    icon: City,
    disabled: false,
  },
  {
    label: '3',
    name: 'Status',
    icon: ChartPie,
  },
  {
    label: '4',
    name: 'Account',
    icon: User,
  },
  {
    label: '5',
    name: 'Contact Us',
    icon: Marker,
  },
]

function handleUserAction(label: string) {
  console.info(label)
}
const currentMenu = ref('')
function handleMenuSelect(label: string) {
  console.info('Selected menu:', label)

  currentMenu.value = label
}
</script>

<template>
  <Layout
    logo="https://www.vexipui.com/vexip-ui.svg"
    sign-name="Royal CASINO"
    :user="user"
    :menus="menus"
    @user-action="handleUserAction"
    @menu-select="handleMenuSelect"
  >
    <template #main>
      <div v-if="!currentMenu">
        <Defut />
      </div>
      <div v-if="currentMenu === '2'">
        <Wallets />
      </div>
      <div v-if="currentMenu === '3'">
        <Statu />
      </div>
      <div v-if="currentMenu === '4'">
        <Users />
      </div>
    </template>
  </Layout>
</template>

<style scoped>
.vxp-layout {
  height: 100vh;
  width: 100vw;
}
</style>
