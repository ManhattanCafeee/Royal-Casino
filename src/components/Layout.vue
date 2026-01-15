<script setup lang="ts">
import Defut from '@/views/Defut.vue'
import Statu from '@/views/Statu.vue'
import Users from '@/views/Users.vue'
import Wallets from '@/views/Wallets.vue'
import Contact_us from '@/views/Conect_us.vue'
import { ChartPie, City, EnvelopesBulk, Marker, User } from '@vexip-ui/icons'
import type { MenuOptions } from 'vexip-ui'
import { Layout as VLayout } from 'vexip-ui'
import { ref } from 'vue'
import { useConfigStore } from '@/stores/counter'

const user = {
  name: 'NULL',
  email: 'NULL',
}

const config = useConfigStore()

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
    name: 'Home',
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
  <VLayout
    logo="https://www.vexipui.com/vexip-ui.svg"
    sign-name="Royal CASINO"
    v-model:color="config.color"
    v-model:dark-mode="config.darkMode"
    v-model:reduced="config.reduced"
    v-model:expanded="config.expanded"
    :user="user"
    :menus="menus"
    @user-action="handleUserAction"
    @menu-select="handleMenuSelect"
    fit-window
    fixed-main
  >
    <template #main>
      <div v-if="!currentMenu">
        <Defut />
      </div>
      <div v-if="currentMenu === '2'">
        <Defut />
      </div>
      <div v-if="currentMenu === '3'">
        <Statu />
      </div>
      <div v-if="currentMenu === '4'">
        <Users />
      </div>
      <div v-if="currentMenu === '5'">
        <Contact_us />
      </div>
    </template>
  </VLayout>
</template>
