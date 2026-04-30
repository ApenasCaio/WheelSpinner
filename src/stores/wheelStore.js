import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { colorByIndex } from '../utils/colors'

const STORAGE_KEY = 'wheel-spinner:v1'
const MAX_ITEM_LENGTH = 60
const MAX_ITEMS = 100
const CAIO_MENIN_COLOR = 'linear-gradient(45deg, #c084fc, #6200ee)'
const CAIO_COLOR = '#6200ee'
const MENIN_COLOR = '#f43f5e'

function normalizeForMatch(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

function resolveItemColor(label, index, fallbackColor = null) {
  const normalized = normalizeForMatch(label)

  if (normalized.includes('caio menin')) return CAIO_MENIN_COLOR
  if (normalized.includes('caio')) return CAIO_COLOR
  if (normalized.includes('menin')) return MENIN_COLOR

  return fallbackColor || colorByIndex(index)
}

function normalizeText(text) {
  return text.replace(/\s+/g, ' ').trim().slice(0, MAX_ITEM_LENGTH)
}

function parseItems(rawText) {
  return rawText
    .split(/[\n,]+/)
    .map(normalizeText)
    .filter(Boolean)
    .slice(0, MAX_ITEMS)
}

function loadInitialState() {
  const fallback = {
    items: [
      { id: crypto.randomUUID(), label: 'Alice', color: colorByIndex(0), locked: false },
      { id: crypto.randomUUID(), label: 'Bruno', color: colorByIndex(1), locked: false },
      { id: crypto.randomUUID(), label: 'Carla', color: colorByIndex(2), locked: false },
      { id: crypto.randomUUID(), label: 'Diego', color: colorByIndex(3), locked: false },
    ],
    removeAfterSpin: false,
    soundEnabled: true,
    isDark: false,
  }

  const serialized = localStorage.getItem(STORAGE_KEY)
  if (!serialized) return fallback

  try {
    const parsed = JSON.parse(serialized)
    if (!Array.isArray(parsed.items) || parsed.items.length === 0) return fallback

    const safeItems = parsed.items
      .map((item, index) => ({
        id: item.id || crypto.randomUUID(),
        label: normalizeText(String(item.label || '')),
        color: resolveItemColor(
          normalizeText(String(item.label || '')),
          index,
          item.color,
        ),
        locked: Boolean(item.locked),
      }))
      .filter((item) => item.label)

    return {
      items: safeItems.length ? safeItems : fallback.items,
      removeAfterSpin: Boolean(parsed.removeAfterSpin),
      soundEnabled: parsed.soundEnabled !== false,
      isDark: Boolean(parsed.isDark),
    }
  } catch {
    return fallback
  }
}

export const useWheelStore = defineStore('wheel', () => {
  const initial = loadInitialState()

  const items = ref(initial.items)
  const removeAfterSpin = ref(initial.removeAfterSpin)
  const soundEnabled = ref(initial.soundEnabled)
  const isDark = ref(initial.isDark)
  const lastResult = ref(null)

  const canSpin = computed(() => items.value.length >= 2)

  function toggleDark() {
    isDark.value = !isDark.value
  }

  function setItemsFromText(rawText) {
    const labels = parseItems(rawText)
    const oldItems = [...items.value]

    items.value = labels.map((label, index) => {
      const existingIdx = oldItems.findIndex((i) => i.label === label)
      if (existingIdx !== -1) {
        const existing = oldItems.splice(existingIdx, 1)[0]
        return {
          ...existing,
          color: resolveItemColor(label, index, existing.color)
        }
      }
      return {
        id: crypto.randomUUID(),
        label,
        color: resolveItemColor(label, items.value.length + index),
        locked: false,
      }
    })
  }

  function addItem(label) {
    const safeLabel = normalizeText(label)
    if (!safeLabel || items.value.length >= MAX_ITEMS) return

    items.value.push({
      id: crypto.randomUUID(),
      label: safeLabel,
      color: resolveItemColor(safeLabel, items.value.length),
      locked: false,
    })
  }

  function removeItem(id) {
    if (items.value.length <= 1) return
    items.value = items.value.filter((item) => item.id !== id)
  }

  function toggleLock(id) {
    const target = items.value.find((item) => item.id === id)
    if (target) target.locked = !target.locked
  }

  function setResult(item) {
    lastResult.value = item

    if (!removeAfterSpin.value || item.locked) return

    if (items.value.length > 1) {
      items.value = items.value.filter((entry) => entry.id !== item.id)
    }
  }

  watch(
    [items, removeAfterSpin, soundEnabled, isDark],
    () => {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          items: items.value,
          removeAfterSpin: removeAfterSpin.value,
          soundEnabled: soundEnabled.value,
          isDark: isDark.value,
        }),
      )
    },
    { deep: true },
  )

  return {
    items,
    removeAfterSpin,
    soundEnabled,
    isDark,
    lastResult,
    canSpin,
    addItem,
    removeItem,
    setItemsFromText,
    toggleLock,
    setResult,
    toggleDark,
  }
})

