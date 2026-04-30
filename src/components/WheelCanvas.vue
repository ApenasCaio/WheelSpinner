<template>
  <section class="relative flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 sm:p-4 lg:max-w-[440px]">
    <div 
      class="absolute -top-1 z-30 origin-top drop-shadow-lg filter"
      :style="{ transform: `rotate(${pointerRotation}deg)` }"
    >
      <svg viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-6 h-auto sm:w-7">
        <path d="M12 32L0 0H24L12 32Z" :fill="props.isDark ? '#f8fafc' : '#0f172a'" :stroke="props.isDark ? '#0f172a' : '#ffffff'" stroke-width="1.5" stroke-linejoin="round"/>
        <circle cx="12" cy="6" r="3" :fill="props.isDark ? '#0f172a' : '#cbd5e1'" />
      </svg>
    </div>
    <div class="relative w-full max-w-[560px] lg:max-w-[394px]">
      <template v-if="props.isDark">
        <div 
          v-for="i in 12" 
          v-show="i !== 12"
          :key="i"
          class="absolute z-20 h-2.5 w-2.5 rounded-full transition-all duration-300"
          :class="[
            isSpinning ? 'scale-150' : 'opacity-80 scale-90',
          ]"
          :style="{
            left: `${50 + 48.5 * Math.cos((i * 30 - 90) * Math.PI / 180)}%`,
            top: `${50 + 48.5 * Math.sin((i * 30 - 90) * Math.PI / 180)}%`,
            transform: 'translate(-50%, -50%)',
            backgroundColor: isSpinning 
              ? `hsl(${(i * 30 + (currentTime / 8)) % 360}, 100%, 70%)` 
              : `hsl(${i * 30}, 70%, 50%)`,
            boxShadow: isSpinning 
              ? `0 0 15px hsl(${(i * 30 + (currentTime / 8)) % 360}, 100%, 60%), 0 0 5px white` 
              : `0 0 8px hsl(${i * 30}, 70%, 40%)`,
            animation: isSpinning ? `pulse 0.4s infinite alternate ${i * 40}ms` : 'none'
          }"
        ></div>
      </template>

      <canvas 
        ref="canvasRef" 
        class="aspect-square w-full rounded-full border-4 border-slate-200 transition-colors duration-300 dark:border-slate-800 touch-none cursor-grab active:cursor-grabbing" 
        width="394" 
        height="394"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @pointerleave="onPointerUp"
      />
    </div>

    <button
      class="w-full max-w-sm rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 sm:text-base"
      :disabled="isSpinning || !canSpin"
      @click="spin"
    >
      {{ isSpinning ? 'Girando...' : 'Girar' }}
    </button>
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useWheelPhysics } from '../composables/useWheelPhysics'

const props = defineProps({
  items: { type: Array, default: () => [] },
  canSpin: { type: Boolean, default: false },
  soundEnabled: { type: Boolean, default: true },
  isDark: { type: Boolean, default: false },
})

const emit = defineEmits(['result'])
const canvasRef = ref(null)
const rotation = ref(0)
const isSpinning = ref(false)
const spinDirection = ref(1)
const canvasSize = ref(560)
const resizeObserver = ref(null)

const currentTime = ref(Date.now())
let rgbFrameId = null

function updateRGB() {
  currentTime.value = Date.now()
  if (isSpinning.value) {
    rgbFrameId = requestAnimationFrame(updateRGB)
  }
}

watch(isSpinning, (spinning) => {
  if (spinning) {
    updateRGB()
  } else if (rgbFrameId) {
    cancelAnimationFrame(rgbFrameId)
  }
})
const { createSpinPlan, animateSpin } = useWheelPhysics()
const TAU = Math.PI * 2
const wheelItems = computed(() => props.items)

const pointerRotation = computed(() => {
  const total = wheelItems.value.length
  if (total < 2) return 0
  const arc = TAU / total
  const pointerAngleOnWheel = (TAU * 0.75 - rotation.value) % TAU
  const normalized = (pointerAngleOnWheel + TAU) % TAU
  const d = normalized % arc
  
  const threshold = Math.min(0.2, arc / 3)
  
  if (spinDirection.value > 0) {
    if (d < threshold) {
      return ((threshold - d) / threshold) * -28
    }
  } else {
    if (d > arc - threshold) {
      return ((d - (arc - threshold)) / threshold) * 28
    }
  }
  return 0
})

function drawWheel() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const dpr = window.devicePixelRatio || 1
  const size = canvasSize.value

  canvas.width = size * dpr
  canvas.height = size * dpr
  canvas.style.width = `${size}px`
  canvas.style.height = `${size}px`

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, size, size)

  const center = size / 2
  const radius = center - 10
  ctx.save()
  ctx.translate(center, center)
  ctx.rotate(rotation.value)

  const total = wheelItems.value.length
  if (!total) {
    ctx.restore()
    return
  }

  const arc = TAU / total

  function getContrastColor(hexColor) {
    let hex = hexColor
    if (hex.includes('gradient')) {
      const match = hex.match(/#[0-9a-fA-F]{3,8}/)
      hex = match ? match[0] : '#6200ee'
    }
    hex = hex.replace('#', '')
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('')
    const r = parseInt(hex.substr(0, 2), 16)
    const g = parseInt(hex.substr(2, 2), 16)
    const b = parseInt(hex.substr(4, 2), 16)
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000
    return yiq >= 128 ? '#0f172a' : '#ffffff'
  }

  wheelItems.value.forEach((item, index) => {
    const start = index * arc
    const end = start + arc

    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.arc(0, 0, radius, start, end)
    ctx.closePath()

    if (item.color.includes('gradient')) {
      const hexColors = item.color.match(/#[0-9a-fA-F]{3,8}/g) || []
      const c1 = hexColors[0] || '#6200ee'
      const c2 = hexColors[1] || '#c084fc'

      const midAngle = start + arc / 2
      const x2 = Math.cos(midAngle) * radius
      const y2 = Math.sin(midAngle) * radius
      const gradient = ctx.createLinearGradient(0, 0, x2, y2)
      gradient.addColorStop(0, c1)
      gradient.addColorStop(1, c2)
      ctx.fillStyle = gradient
    } else {
      ctx.fillStyle = item.color
    }

    ctx.fill()

    const textColor = getContrastColor(item.color)

    ctx.save()
    ctx.rotate(start + arc / 2)
    ctx.fillStyle = textColor
    const fontSize = Math.max(10, Math.floor(size * 0.035))
    ctx.font = `700 ${fontSize}px "Inter", sans-serif`
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    ctx.fillText(item.label.slice(0, 18), radius - 24, 0)
    ctx.restore()
  })

  const pegRadius = Math.max(2.5, size * 0.008)
  const pegOffset = Math.max(3, size * 0.01)

  ctx.fillStyle = '#f8fafc'
  ctx.lineWidth = Math.max(1, size * 0.003)
  ctx.strokeStyle = '#e2e8f0'
  for (let i = 0; i < total; i++) {
    const angle = i * arc
    const px = Math.cos(angle) * (radius - pegOffset)
    const py = Math.sin(angle) * (radius - pegOffset)
    
    ctx.beginPath()
    ctx.arc(px, py, pegRadius, 0, TAU)
    ctx.fill()
    ctx.stroke()
  }

  ctx.restore()
  ctx.beginPath()
  ctx.arc(center, center, Math.max(14, Math.floor(size * 0.03)), 0, TAU)
  ctx.fillStyle = props.isDark ? '#1e293b' : '#ffffff'
  ctx.fill()
  
  ctx.lineWidth = 3
  ctx.strokeStyle = props.isDark ? '#f8fafc' : '#0f172a'
  ctx.stroke()
}

function updateCanvasSize() {
  const canvas = canvasRef.value
  if (!canvas || !canvas.parentElement) return
  const containerWidth = canvas.parentElement.clientWidth
  canvasSize.value = Math.max(250, Math.min(394, containerWidth - 8))
  drawWheel()
}

let audioCtx = null

function playTick() {
  if (!props.soundEnabled) return
  
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume()
  }

  const oscillator = audioCtx.createOscillator()
  const gainNode = audioCtx.createGain()
  
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(800, audioCtx.currentTime)
  oscillator.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.05)
  
  gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05)
  
  oscillator.connect(gainNode)
  gainNode.connect(audioCtx.destination)
  
  oscillator.start()
  oscillator.stop(audioCtx.currentTime + 0.05)
}

function getSelectedItem(finalRotation) {
  const total = wheelItems.value.length
  const normalized = ((finalRotation % TAU) + TAU) % TAU
  const pointerAngle = (TAU * 0.75 - normalized + TAU) % TAU
  const segment = TAU / total
  const index = Math.floor(pointerAngle / segment) % total
  return wheelItems.value[index]
}

function spin(direction) {
  if (isSpinning.value || wheelItems.value.length < 2) return
  isSpinning.value = true
  const plan = createSpinPlan(wheelItems.value.length)
  let lastIndex = -1

  const dir = (typeof direction === 'number' && direction < 0) ? -1 : 1
  spinDirection.value = dir
  const totalRot = plan.totalRotation * dir

  animateSpin({
    fromRotation: rotation.value,
    totalRotation: totalRot,
    durationMs: plan.durationMs,
    onUpdate: (next) => {
      rotation.value = next
      drawWheel()
      const current = getSelectedItem(next)
      const currentIndex = wheelItems.value.findIndex((item) => item.id === current.id)
      if (currentIndex !== lastIndex) {
        playTick()
        lastIndex = currentIndex
      }
    },
    onDone: (next) => {
      rotation.value = next
      isSpinning.value = false
      emit('result', getSelectedItem(next))
    },
  })
}

let isDragging = false
let startAngle = 0
let lastDragAngle = 0
let velocity = 0
let lastTime = 0
let animationFrameId = null

function getPointerAngle(e) {
  const canvas = canvasRef.value
  if (!canvas) return 0
  const rect = canvas.getBoundingClientRect()
  const x = e.clientX - rect.left - rect.width / 2
  const y = e.clientY - rect.top - rect.height / 2
  return Math.atan2(y, x)
}

function onPointerDown(e) {
  if (isSpinning.value || !props.canSpin) return
  isDragging = true
  cancelAnimationFrame(animationFrameId)
  startAngle = getPointerAngle(e)
  lastDragAngle = startAngle
  lastTime = performance.now()
  velocity = 0
  e.target.setPointerCapture(e.pointerId)
}

function onPointerMove(e) {
  if (!isDragging) return
  const currentAngle = getPointerAngle(e)
  let delta = currentAngle - lastDragAngle
  
  if (delta > Math.PI) delta -= Math.PI * 2
  if (delta < -Math.PI) delta += Math.PI * 2
  
  rotation.value += delta
  spinDirection.value = delta >= 0 ? 1 : -1
  lastDragAngle = currentAngle
  
  const now = performance.now()
  const dt = now - lastTime
  if (dt > 0) {
    velocity = delta / dt 
    lastTime = now
  }
}

function onPointerUp(e) {
  if (!isDragging) return
  isDragging = false
  e.target.releasePointerCapture(e.pointerId)
  
  if (Math.abs(velocity) > 0.005) {
    spin(velocity > 0 ? 1 : -1)
  }
}

watch(() => [wheelItems.value, rotation.value, props.isDark], drawWheel, { deep: true })
onMounted(() => {
  setTimeout(() => {
    updateCanvasSize()
    drawWheel()
  }, 50)

  resizeObserver.value = new ResizeObserver(updateCanvasSize)
  if (canvasRef.value?.parentElement) {
    resizeObserver.value.observe(canvasRef.value.parentElement)
  }
})

onUnmounted(() => {
  resizeObserver.value?.disconnect()
  cancelAnimationFrame(animationFrameId)
})
</script>
