<template>
  <div class="digital-display">
    <canvas
      v-for="(digit, i) in digits"
      :key="'d' + i"
      :ref="el => setRef('d' + i, el)"
      class="digit-canvas"
    ></canvas>
    <canvas
      v-if="showColon"
      ref="colonCanvas"
      class="colon-canvas"
    ></canvas>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, nextTick } from 'vue'

const props = defineProps({
  value: { type: [Number, String], default: 0 },
  scale:  { type: Number, default: 1 },
  showColon: { type: Boolean, default: false }
})

const SEG = {
  top: { rs: 0, re: 1, cs: 1, ce: 8 },
  mid: { rs: 6, re: 7, cs: 1, ce: 8 },
  bot: { rs: 12, re: 13, cs: 1, ce: 8 },
  tl:  { rs: 2, re: 5, cs: 0, ce: 1 },
  tr:  { rs: 2, re: 5, cs: 8, ce: 9 },
  bl:  { rs: 8, re: 11, cs: 0, ce: 1 },
  br:  { rs: 8, re: 11, cs: 8, ce: 9 }
}

const DIGIT_SEGS = {
  0: ['top','bot','tl','tr','bl','br'],
  1: ['tr','br'],
  2: ['top','tr','mid','bl','bot'],
  3: ['top','tr','mid','br','bot'],
  4: ['tl','tr','mid','br'],
  5: ['top','tl','mid','br','bot'],
  6: ['top','tl','mid','bl','br','bot'],
  7: ['top','tr','br'],
  8: ['top','mid','bot','tl','tr','bl','br'],
  9: ['top','tl','tr','mid','br','bot']
}

function makeMap(d) {
  const arr = new Array(140).fill(0)
  const segs = DIGIT_SEGS[d]
  if (!segs) return arr
  for (const key of segs) {
    const s = SEG[key]
    for (let r = s.rs; r <= s.re; r++)
      for (let c = s.cs; c <= s.ce; c++)
        arr[r * 10 + c] = 1
  }
  return arr
}

const digits = ref([])
const refs = {}
const colonCanvas = ref(null)

function setRef(key, el) { if (el) refs[key] = el }

function drawDigit(canvas, map) {
  const sc = props.scale || 1
  const size = 3 * sc, gap = 1 * sc
  const w = 10 * (size + gap) - gap
  const h = 14 * (size + gap) - gap
  canvas.width = w; canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, w, h)
  for (let row = 0; row < 14; row++) {
    for (let col = 0; col < 10; col++) {
      if (map[row * 10 + col]) {
        ctx.fillStyle = '#00ff66'
        ctx.shadowColor = '#00ff66'
        ctx.shadowBlur = 5 * sc
        ctx.fillRect(col * (size + gap), row * (size + gap), size, size)
      }
    }
  }
}

function drawColon() {
  const canvas = colonCanvas.value
  if (!canvas) return
  const sc = props.scale || 1
  const size = 3 * sc, gap = 1 * sc
  const w = size + gap * 2
  const h = 14 * (size + gap) - gap
  canvas.width = w; canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = '#00ff66'
  ctx.shadowColor = '#00ff66'
  ctx.shadowBlur = 5 * sc
  ctx.fillRect(gap, 3 * (size + gap), size, size)
  ctx.fillRect(gap, 9 * (size + gap), size, size)
}

function draw() {
  digits.value = String(props.value ?? 0).split('')
  nextTick(() => {
    digits.value.forEach((ch, i) => {
      const c = refs['d' + i]
      if (c) drawDigit(c, makeMap(ch))
    })
    if (props.showColon) drawColon()
  })
}

watch(() => [props.value, props.scale], draw)
onMounted(draw)
</script>

<style scoped>
.digital-display { display: flex; align-items: center; gap: 4px; }
.digit-canvas, .colon-canvas { display: block; }
</style>
