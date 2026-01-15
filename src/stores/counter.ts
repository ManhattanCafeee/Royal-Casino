// stores/counter.js
import { defineStore } from 'pinia'

export const useConfigStore = defineStore('config', {
  state: () => {
    return { darkMode: false, color: 'blue', reduced: false, expanded: false }
  },
  // 也可以这样定义
  // state: () => ({ count: 0 })
  persist: { storage: localStorage },
})
