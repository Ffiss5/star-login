<template>
  <div ref="container" class="space-container"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'

const container = ref(null)
let scene, camera, renderer, p, clock
let animationId
let targetMouseX = 0, targetMouseY = 0
let currentMouseX = 0, currentMouseY = 0

const uniforms = {
  time: { value: 0 },
  pointScale: { value: 300 }
}

const vertexShader = /* glsl */ `
  attribute float sizes;
  attribute vec4  shift;
  varying   vec3  vColor;
  uniform   float time;
  uniform   float pointScale;

  void main() {
    float d = length(abs(position) / vec3(40.0, 10.0, 40.0));
    d = clamp(d, 0.0, 1.0);
    vColor = mix(
      vec3(227.0, 155.0,   0.0),
      vec3(100.0,  50.0, 255.0),
      d
    ) / 255.0;

    float moveT = mod(shift.x + shift.z * time, 6.283185307179586);
    float moveS = mod(shift.y + shift.z * time, 6.283185307179586);
    vec3 moved = position + vec3(
      cos(moveS) * sin(moveT),
      cos(moveT),
      sin(moveS) * sin(moveT)
    ) * shift.w;

    vec4 mvPosition = modelViewMatrix * vec4(moved, 1.0);
    gl_Position      = projectionMatrix * mvPosition;
    gl_PointSize     = pointScale * sizes / -mvPosition.z;
  }
`

const fragmentShader = /* glsl */ `
  varying vec3 vColor;

  void main() {
    float d     = length(gl_PointCoord.xy - 0.5);
    float alpha = smoothstep(0.5, 0.1, d);
    gl_FragColor = vec4(vColor, alpha);
  }
`

onMounted(() => {
  initThree()
  window.addEventListener('resize', onResize)
  window.addEventListener('mousemove', onMouseMove)
})

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('mousemove', onMouseMove)
  if (renderer) {
    renderer.dispose()
    if (container.value && renderer.domElement) {
      container.value.removeChild(renderer.domElement)
    }
  }
})

function onMouseMove(e) {
  targetMouseX = (e.clientX / window.innerWidth) * 2 - 1
  targetMouseY = (e.clientY / window.innerHeight) * 2 - 1
}

function onResize() {
  const w = window.innerWidth
  const h = window.innerHeight
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  renderer.setSize(w, h)
  uniforms.pointScale.value = h * 0.25
}

function initThree() {
  const w = window.innerWidth
  const h = window.innerHeight

  scene = new THREE.Scene()
  scene.background = new THREE.Color(0x160016)
  camera = new THREE.PerspectiveCamera(60, w / h, 1, 1000)
  camera.position.set(0, 4, 21)
  camera.lookAt(0, 0, 0)

  renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setSize(w, h)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  container.value.appendChild(renderer.domElement)

  uniforms.pointScale.value = h * 0.25

  const sizes = []
  const shift = []

  function pushShift() {
    shift.push(
      Math.random() * Math.PI,
      Math.random() * Math.PI * 2,
      (Math.random() * 0.9 + 0.1) * Math.PI * 0.1,
      Math.random() * 0.9 + 0.1
    )
  }

  const pts = new Array(3000).fill().map(() => {
    sizes.push(Math.random() * 1.5 + 0.5)
    pushShift()
    return new THREE.Vector3()
      .randomDirection()
      .multiplyScalar(Math.random() * 0.5 + 9.5)
  })

  for (let i = 0; i < 8000; i++) {
    const r = 10, R = 40
    const rand = Math.pow(Math.random(), 1.5)
    const radius = Math.sqrt(R * R * rand + (1 - rand) * r * r)
    pts.push(
      new THREE.Vector3().setFromCylindricalCoords(
        radius,
        Math.random() * 2 * Math.PI,
        (Math.random() - 0.5) * 2
      )
    )
    sizes.push(Math.random() * 1.5 + 0.5)
    pushShift()
  }

  const geometry = new THREE.BufferGeometry().setFromPoints(pts)
  geometry.setAttribute('sizes', new THREE.Float32BufferAttribute(sizes, 1))
  geometry.setAttribute('shift', new THREE.Float32BufferAttribute(shift, 4))

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  })

  p = new THREE.Points(geometry, material)
  p.rotation.order = 'ZYX'
  p.rotation.z = 0.2
  scene.add(p)

  clock = new THREE.Clock()
  animate()
}

function animate() {
  animationId = requestAnimationFrame(animate)
  const t = clock.getElapsedTime() * 0.5
  uniforms.time.value = t * Math.PI

  currentMouseX += (targetMouseX - currentMouseX) * 0.05
  currentMouseY += (targetMouseY - currentMouseY) * 0.05

  p.rotation.y = t * 0.05 + currentMouseX * 0.4
  p.rotation.x = currentMouseY * 0.15

  renderer.render(scene, camera)
}
</script>

<style scoped>
.space-container {
  position: fixed;
  inset: 0;
  z-index: 0;
}
</style>
