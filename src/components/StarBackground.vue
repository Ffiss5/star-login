<template>
  <canvas ref="canvasRef" class="star-canvas"></canvas>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref(null)
let ctx = null
let animId = null
let particles = []

const BG = '#FFFAF5'
const COUNT = 140

function createParticle(w, h, randomY = true) {
  return {
    x: Math.random() * w,
    y: randomY ? Math.random() * h : -Math.random() * 60,
    size: Math.random() * 7 + 2.5,
    speed: Math.random() * 1.8 + 0.6,
    opacity: Math.random() * 0.22 + 0.06,
    wind: Math.random() * 0.4 - 0.2
  }
}

function init() {
  const canvas = canvasRef.value
  const w = window.innerWidth
  const h = window.innerHeight
  canvas.width = w
  canvas.height = h
  ctx = canvas.getContext('2d')

  particles = []
  for (let i = 0; i < COUNT; i++) {
    particles.push(createParticle(w, h))
  }

  animate()
}

function animate() {
  if (!ctx) return
  const canvas = canvasRef.value
  const w = canvas.width
  const h = canvas.height

  ctx.fillStyle = BG
  ctx.fillRect(0, 0, w, h)

  for (const p of particles) {
    ctx.fillStyle = `rgba(0, 0, 0, ${p.opacity})`
    ctx.fillRect(p.x, p.y, p.size, p.size)

    p.y += p.speed
    p.x += p.wind

    if (p.y > h + p.size) {
      p.y = -p.size
      p.x = Math.random() * w
    }
    if (p.x > w) p.x = 0
    if (p.x < 0) p.x = w
  }

  animId = requestAnimationFrame(animate)
}

function onResize() {
  const canvas = canvasRef.value
  if (!canvas) return
  const w = window.innerWidth
  const h = window.innerHeight
  canvas.width = w
  canvas.height = h
}

onMounted(() => {
  init()
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', onResize)
  if (animId) cancelAnimationFrame(animId)
  ctx = null
})
</script>

<style scoped>
.star-canvas {
  position: fixed;
  inset: 0;
  z-index: 0;
  display: block;
}
</style>
