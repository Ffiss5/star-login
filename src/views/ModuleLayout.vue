<template>
  <div class="app-wrapper">
    <RainBackground />
    <div class="module-overlay">
      <header class="navbar">
        <div class="nav-left">
          <img src="/logo.png" alt="logo" class="nav-logo" />
          <a class="nav-brand" @click="$router.push('/index')">大数据应用刷题平台</a>
          <span class="nav-sep">/</span>
          <span class="nav-current">{{ title }}</span>
        </div>
        <nav class="nav-center">
          <a
            v-for="item in modules"
            :key="item.key"
            class="nav-item"
            :class="{ active: item.key === currentKey }"
            href="javascript:;"
            @click="$router.push('/module/' + item.key)"
          >
            <el-icon :size="18"><component :is="item.icon" /></el-icon>
            <span>{{ item.label }}</span>
          </a>
        </nav>
        <div class="nav-right">
          <div class="user-avatar" @click="$router.push('/index')" v-if="userInfo">
            <img :src="userAvatar" alt="avatar" v-if="userAvatar" />
            <el-icon v-else :size="22"><UserFilled /></el-icon>
          </div>
          <el-button class="logout-btn" @click="handleLogout">退出</el-button>
        </div>
      </header>

      <main class="module-main">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { UserFilled } from '@element-plus/icons-vue'
import RainBackground from '../components/RainBackground.vue'
import http from '../http.js'
import {
  DataAnalysis, TrendCharts, Monitor, PieChart, Grid, Histogram
} from '@element-plus/icons-vue'

const props = defineProps({
  title: { type: String, default: '' }
})

const route = useRoute()
const router = useRouter()
const userInfo = ref(null)
const userAvatar = ref(null)

const currentKey = computed(() => route.params.key)

const modules = [
  { key: 'offline',    label: '离线数据处理',       icon: DataAnalysis },
  { key: 'mining',     label: '数据挖掘',           icon: TrendCharts },
  { key: 'realtime',   label: '数据采集与实时计算',  icon: Monitor },
  { key: 'visual',     label: '数据可视化',          icon: PieChart },
  { key: 'vector',     label: '向量数据库',          icon: Grid },
  { key: 'analysis',   label: '综合分析',            icon: Histogram }
]

function isValidUrl(str) {
  if (!str) return false
  return /^(https?:|\/)/i.test(str)
}

function handleLogout() {
  localStorage.removeItem('userId')
  localStorage.removeItem('username')
  localStorage.removeItem('token')
  router.push('/')
}

onMounted(async () => {
  const id = localStorage.getItem('userId')
  const username = localStorage.getItem('username')
  if (!id || !username) {
    router.push('/')
    return
  }
  try {
    const d = await http.get('/api/index', { params: { id, username } })
    userInfo.value = { name: d.name }
    userAvatar.value = isValidUrl(d.ing_head) ? d.ing_head : null
  } catch (e) { /* ignore */ }
})
</script>

<style scoped>
.module-overlay {
  position: fixed; inset: 0; z-index: 10;
  display: flex; flex-direction: column; pointer-events: none;
}

.navbar {
  display: flex; align-items: center; height: 64px; padding: 0 32px;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.04);
  pointer-events: auto;
  flex-shrink: 0;
}

.nav-left { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
.nav-logo { width: 38px; height: 38px; object-fit: contain; border-radius: 8px; }
.nav-brand {
  color: #3a3a3a; font-size: 17px; font-weight: 600;
  letter-spacing: 1px; white-space: nowrap;
  text-decoration: none; cursor: pointer;
}
.nav-sep { color: #ccc; font-size: 16px; margin: 0 2px; }
.nav-current { color: #8b7355; font-size: 16px; font-weight: 500; white-space: nowrap; }

.nav-center {
  display: flex; align-items: center;
  justify-content: space-evenly; flex: 1; margin: 0 24px;
}
.nav-item {
  display: flex; align-items: center; gap: 6px;
  padding: 8px 14px; color: #888; font-size: 13px; font-weight: 500;
  text-decoration: none; border-radius: 8px; transition: all 0.2s; white-space: nowrap;
}
.nav-item:hover { color: #3a3a3a; background: rgba(0, 0, 0, 0.04); }
.nav-item.active { color: #8b7355; background: rgba(139, 115, 85, 0.1); font-weight: 600; }

.nav-right {
  display: flex; align-items: center; gap: 10px; flex-shrink: 0;
}
.user-avatar {
  width: 36px; height: 36px; border-radius: 50%; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  background: rgba(139, 115, 85, 0.12); cursor: pointer;
  border: 2px solid rgba(139, 115, 85, 0.2);
}
.user-avatar img { width: 100%; height: 100%; object-fit: cover; }
.logout-btn { color: #999 !important; font-size: 13px; }
.logout-btn:hover { color: #666 !important; }

.module-main {
  flex: 1; overflow-y: auto; pointer-events: auto;
  padding: 32px 48px;
}
</style>
