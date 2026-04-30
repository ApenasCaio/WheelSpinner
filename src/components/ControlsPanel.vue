<template>
  <section class="rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 sm:p-4 lg:p-3.5">
    <div class="mb-2 flex items-center justify-between gap-2">
      <h2 class="text-xs font-semibold text-slate-900 dark:text-white sm:text-sm">Lista em tempo real</h2>
      <span class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">{{ items.length }}/100 itens</span>
    </div>

    <label for="bulk-items" class="mb-1.5 block text-[11px] text-slate-600 dark:text-slate-400">
      Um item por linha, vírgula ou ambos
    </label>
    <textarea
      id="bulk-items"
      v-model="bulkInput"
      @focus="isEditing = true"
      @blur="isEditing = false"
      rows="8"
      placeholder="Ana&#10;Bruno&#10;Carla"
      class="h-[180px] w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-slate-500 dark:focus:ring-slate-800 lg:h-[240px]"
    />


    <div class="mt-4 grid gap-2 text-sm text-slate-700 dark:text-slate-300">
      <label class="group flex cursor-pointer items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 transition-colors duration-200 hover:bg-slate-100 dark:bg-slate-800/50 dark:hover:bg-slate-800">
        <div class="relative flex h-5 w-5 shrink-0 items-center justify-center">
          <input
            v-model="removeAfterSpin"
            type="checkbox"
            class="peer sr-only"
          />
          <div class="absolute inset-0 rounded border border-slate-300 bg-white transition-colors duration-300 peer-checked:border-slate-800 peer-checked:bg-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:peer-checked:border-white dark:peer-checked:bg-white"></div>
          <svg class="check-svg relative w-3.5 h-3.5 text-white transition-colors duration-300 peer-checked:text-white dark:text-transparent dark:peer-checked:text-slate-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <span class="select-none">Remover após seleção</span>
      </label>
      <label class="group flex cursor-pointer items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 transition-colors duration-200 hover:bg-slate-100 dark:bg-slate-800/50 dark:hover:bg-slate-800">
        <div class="relative flex h-5 w-5 shrink-0 items-center justify-center">
          <input
            v-model="soundEnabled"
            type="checkbox"
            class="peer sr-only"
          />
          <div class="absolute inset-0 rounded border border-slate-300 bg-white transition-colors duration-300 peer-checked:border-slate-800 peer-checked:bg-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:peer-checked:border-white dark:peer-checked:bg-white"></div>
          <svg class="check-svg relative w-3.5 h-3.5 text-white transition-colors duration-300 peer-checked:text-white dark:text-transparent dark:peer-checked:text-slate-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <span class="select-none">Som habilitado</span>
      </label>
    </div>
  </section>
</template>

<script setup>
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useWheelStore } from '../stores/wheelStore'

const store = useWheelStore()
const { items, removeAfterSpin, soundEnabled } = storeToRefs(store)
const { setItemsFromText } = store

const bulkInput = ref(items.value.map((item) => item.label).join('\n'))
const isEditing = ref(false)

watch(
  bulkInput,
  (value) => {
    setItemsFromText(value)
  },
  { immediate: true },
)

watch(items, (value) => {
  if (isEditing.value) return
  const next = value.map((item) => item.label).join('\n')
  if (next !== bulkInput.value) {
    bulkInput.value = next
  }
})
</script>

<style scoped>
.check-svg path {
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  transition: stroke-dashoffset 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}
input:checked ~ .check-svg path,
input:checked + div + .check-svg path {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 0.25s cubic-bezier(0.4, 0, 0.2, 1) 0.15s;
}
</style>
