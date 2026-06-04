<template>
  <div class="app-wrapper">
    <RainBackground />
    <div class="home-overlay">
      <header class="navbar">
        <div class="nav-left">
          <img src="/logo.png" alt="logo" class="nav-logo" />
          <a class="nav-brand" @click="$router.push('/index')">大数据应用刷题平台</a>
        </div>
        <nav class="nav-center">
          <a
            v-for="item in modules"
            :key="item.key"
            class="nav-item"
            href="javascript:;"
            @click="$router.push('/module/' + item.key)"
          >
            <el-icon :size="20"><component :is="item.icon" /></el-icon>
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

      <div class="scroll-body">
        <section class="countdown-bar" v-if="userInfo">
        <div class="countdown-frame">
          <span class="section-title">比赛倒计时</span>
          <ul class="countdown-list">
            <li>
              <span class="countdown-num">{{ userInfo.months ?? 0 }}</span>
              <p class="countdown-unit">months</p>
            </li>
            <li>
              <span class="countdown-num">{{ userInfo.days ?? 0 }}</span>
              <p class="countdown-unit">days</p>
            </li>
          </ul>
        </div>
      </section>

      <main class="main-content">
        <section class="profile-section" v-if="userInfo">
          <div class="profile-card">
            <div class="profile-avatar">
              <img :src="userAvatar" alt="avatar" v-if="userAvatar" />
              <el-icon v-else :size="72"><UserFilled /></el-icon>
            </div>
            <div class="profile-right">
              <p class="profile-greeting">欢迎回来</p>
              <h3 class="profile-name">{{ userInfo.name }}</h3>
              <p class="profile-email">{{ userInfo.email }}</p>
            </div>
          </div>
        </section>

        <section class="reserved-section"></section>
      </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { UserFilled } from '@element-plus/icons-vue'
import RainBackground from '../components/RainBackground.vue'
import http from '../http.js'
import {
  DataAnalysis, TrendCharts, Monitor, PieChart, Grid, Histogram
} from '@element-plus/icons-vue'

const router = useRouter()
const userInfo = ref(null)
const userAvatar = ref(null)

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
  let id = localStorage.getItem('userId')
  const username = localStorage.getItem('username')
  const token = localStorage.getItem('token')
  id=Number(id)
  console.log('加载用户信息:', { id, username })
  if (!id || !username) {
    router.push('/')
    return
  }
  try {
    const d = await http.get('/api/index', { params: { id, username } })
    userInfo.value = {
      name: d.name,
      email: d.email,
      months: d.months ?? null,
      days: d.days ?? null
    }
    userAvatar.value = isValidUrl(d.ing_head) ? d.ing_head : null
  } catch (e) {
    console.error('加载用户信息失败:', e)
  }
})
</script>

<style scoped>
.home-overlay {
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

.scroll-body {
  flex: 1;
  overflow-y: auto;
  pointer-events: auto;
}

.nav-left { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
.nav-logo { width: 38px; height: 38px; object-fit: contain; border-radius: 8px; }

.nav-brand {
  color: #3a3a3a; font-size: 17px; font-weight: 600;
  letter-spacing: 1px; white-space: nowrap;
  text-decoration: none; cursor: pointer;
}

.nav-center {
  display: flex; align-items: center;
  justify-content: space-evenly; flex: 1; margin: 0 24px;
}

.nav-item {
  display: flex; align-items: center; gap: 8px;
  padding: 10px 20px; color: #666; font-size: 15px; font-weight: 500;
  text-decoration: none; border-radius: 10px; transition: all 0.2s; white-space: nowrap;
}
.nav-item:hover { color: #3a3a3a; background: rgba(0, 0, 0, 0.04); }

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

.main-content {
  flex: 1; display: flex; flex-direction: column;
  pointer-events: auto;
}

/* ===== countdown bar (below navbar) ===== */
.countdown-bar {
  display: flex; align-items: center; justify-content: center;
  padding: 32px 0 20px;
  pointer-events: auto;
  background: rgba(255,255,255,0.15);
  border-bottom: 1px solid rgba(0,0,0,0.04);
}

.countdown-frame {
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 16px;
  padding: 32px 56px 28px;
  text-align: center;
  background: rgba(255,255,255,0.3);
}

.section-title {
  display: block;
  color: #8b7355;
  font-size: 15px; font-weight: 600; letter-spacing: 4px;
  margin-bottom: 12px;
}

.countdown-list {
  display: flex; gap: 64px; list-style: none; margin: 0; padding: 0;
}

.countdown-list li {
  text-align: center;
}

.countdown-num {
  display: block;
  font-size: 80px; font-weight: 700; color: #2c2c2c;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.countdown-unit {
  font-size: 16px; color: #999; margin: 10px 0 0;
  text-transform: uppercase; letter-spacing: 2px;
}

/* ===== profile section (middle 1/3) ===== */
.profile-section {
  flex: 1.5;
  display: flex; align-items: center;
  padding: 0 48px;
}

.profile-card {
  display: flex; align-items: center; gap: 40px;
  width: 100%;
  background: transparent;
  backdrop-filter: none;
  border: none;
  border-radius: 0;
  padding: 16px 0;
  box-shadow: none;
}

.profile-avatar {
  width: 110px; height: 110px; border-radius: 50%; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, #e8ddd0, #f5efe6);
  flex-shrink: 0;
  border: 3px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}
.profile-avatar img { width: 100%; height: 100%; object-fit: cover; }

.profile-right {
  display: flex; flex-direction: column; gap: 8px;
}

.profile-greeting {
  color: #999;
  font-size: 16px; margin: 0;
  font-weight: 400;
}

.profile-name {
  color: #8b7355;
  font-size: 36px; font-weight: 700; margin: 0;
  letter-spacing: 1px;
}

.profile-email {
  color: #999;
  font-size: 16px; margin: 0;
}

/* ===== reserved section (bottom 1/3) ===== */
.reserved-section {
  flex: 1;
}
</style>
