<template>
  <div class="app-wrapper">
    <RainBackground />
    <div class="module-overlay">
      <header class="navbar">
        <div class="nav-left">
          <img src="/logo.png" alt="logo" class="nav-logo" />
          <a class="nav-brand" @click="$router.push('/index')">大数据应用刷题平台</a>
          <span class="nav-sep">/</span>
          <span class="nav-current">{{ module?.label }}</span>
        </div>
        <div class="nav-right">
          <div class="user-avatar" @click="$router.push('/index')" v-if="userInfo">
            <img :src="userAvatar" alt="avatar" v-if="userAvatar" />
            <el-icon v-else :size="22"><UserFilled /></el-icon>
          </div>
        </div>
      </header>

      <main class="main-content">
        <div class="module-placeholder">
          <el-icon :size="48"><component :is="module?.icon" /></el-icon>
          <h2>{{ module?.label }}</h2>
          <p class="module-desc">{{ module?.desc }}</p>
          <p class="module-tip">模块开发中，敬请期待...</p>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { UserFilled } from '@element-plus/icons-vue'
import RainBackground from '../components/RainBackground.vue'
import http from '../http.js'
import {
  DataAnalysis, TrendCharts, Monitor, PieChart, Grid, Histogram
} from '@element-plus/icons-vue'

const route = useRoute()
const userInfo = ref(null)
const userAvatar = ref(null)

const modules = {
  offline:  { label: '离线数据处理',       icon: DataAnalysis, desc: '批量处理大规模离线数据，支持 ETL 管道、数据清洗与格式转换。' },
  mining:   { label: '数据挖掘',           icon: TrendCharts,  desc: '关联规则、聚类、分类算法，从海量数据中提取隐含模式。' },
  realtime: { label: '数据采集与实时计算',  icon: Monitor,      desc: '流式数据接入，实时计算引擎，毫秒级响应延迟。' },
  visual:   { label: '数据可视化',          icon: PieChart,     desc: '多维度图表、仪表盘、大屏展示，拖拽式配置。' },
  vector:   { label: '向量数据库',          icon: Grid,         desc: '高维向量存储与检索，支持语义搜索与相似度匹配。' },
  analysis: { label: '综合分析',            icon: Histogram,    desc: '跨模块关联分析，生成综合报表与智能洞察。' }
}

const module = computed(() => modules[route.params.key])

function isValidUrl(str) {
  if (!str) return false
  return /^(https?:|\/)/i.test(str)
}

onMounted(async () => {
  const id = localStorage.getItem('userId')
  const username = localStorage.getItem('username')
  if (!id || !username) return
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
  pointer-events: auto;
}

.nav-left { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
.nav-logo { width: 38px; height: 38px; object-fit: contain; border-radius: 8px; }
.nav-brand { color: #3a3a3a; font-size: 16px; font-weight: 600; text-decoration: none; cursor: pointer; }
.nav-sep { color: #ccc; font-size: 16px; }
.nav-current { color: #8b7355; font-size: 16px; font-weight: 500; }
.nav-right { flex-shrink: 0; margin-left: auto; }

.user-avatar {
  width: 38px; height: 38px; border-radius: 50%; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  background: rgba(139, 115, 85, 0.12); cursor: pointer;
  border: 2px solid rgba(139, 115, 85, 0.3);
}
.user-avatar img { width: 100%; height: 100%; object-fit: cover; }

.main-content {
  flex: 1; display: flex; align-items: center; justify-content: center;
  pointer-events: auto; padding: 24px;
}

.module-placeholder {
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 20px; padding: 56px 72px; text-align: center;
  box-shadow: 0 4px 32px rgba(0, 0, 0, 0.06);
}
.module-placeholder h2 { color: #3a3a3a; font-size: 24px; font-weight: 600; margin: 20px 0 16px; }
.module-desc { color: #777; font-size: 15px; line-height: 1.8; margin: 0 0 24px; }
.module-tip { color: #b8956a; font-size: 14px; margin: 0; }
</style>
