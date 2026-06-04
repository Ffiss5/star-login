<template>
  <ModuleLayout title="数据可视化">
    <div class="module-page">
      <div class="module-hero">
        <div class="hero-icon visual">
          <el-icon :size="56"><PieChart /></el-icon>
        </div>
        <div class="hero-text">
          <h1>数据可视化</h1>
          <p class="hero-desc">多维度图表、仪表盘、大屏展示，拖拽式配置。</p>
        </div>
      </div>

      <div class="module-grid">
        <div class="feature-card" v-for="item in features" :key="item.title">
          <el-icon :size="28"><component :is="item.icon" /></el-icon>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>

      <div class="module-status">
        <el-icon :size="20"><Setting /></el-icon>
        <span>模块开发中，敬请期待...</span>
      </div>
    </div>
  </ModuleLayout>
</template>

<script setup>
import ModuleLayout from './ModuleLayout.vue'
import { PieChart, DataLine, Odometer, View, Setting } from '@element-plus/icons-vue'

const features = [
  { title: '图表组件', desc: '折线、柱状、饼图、散点等丰富图表', icon: DataLine },
  { title: '仪表盘', desc: '实时数据监控与 KPI 展示', icon: Odometer },
  { title: '大屏展示', desc: '自适应大屏方案，支持投屏展示', icon: View }
]
</script>

<style scoped>
.module-page { max-width: 960px; margin: 0 auto; }

.module-hero {
  display: flex; align-items: center; gap: 28px;
  background: rgba(255,255,255,0.82); backdrop-filter: blur(20px);
  border: 1px solid rgba(0,0,0,0.06); border-radius: 20px;
  padding: 40px 48px; margin-bottom: 28px;
  box-shadow: 0 4px 32px rgba(0,0,0,0.06);
}
.hero-icon {
  width: 96px; height: 96px; border-radius: 20px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, #fa709a, #fee140); color: #fff;
}
.hero-icon.visual { background: linear-gradient(135deg, #fa709a, #fee140); }
.hero-text h1 { font-size: 28px; font-weight: 700; color: #2c2c2c; margin: 0 0 8px; }
.hero-desc { color: #777; font-size: 15px; line-height: 1.6; margin: 0; }

.module-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;
  margin-bottom: 28px;
}
.feature-card {
  background: rgba(255,255,255,0.82); backdrop-filter: blur(20px);
  border: 1px solid rgba(0,0,0,0.06); border-radius: 16px;
  padding: 28px; transition: transform 0.2s, box-shadow 0.2s;
}
.feature-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.08); }
.feature-card .el-icon { color: #fa709a; margin-bottom: 12px; }
.feature-card h3 { font-size: 16px; font-weight: 600; color: #2c2c2c; margin: 0 0 8px; }
.feature-card p { font-size: 13px; color: #888; margin: 0; line-height: 1.5; }

.module-status {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  padding: 20px; color: #b8956a; font-size: 14px;
  background: rgba(255,255,255,0.6); border-radius: 12px;
  border: 1px dashed rgba(184,149,106,0.3);
}
</style>
