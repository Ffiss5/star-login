<template>
  <ModuleLayout title="综合分析">
    <div class="module-page">
      <div class="module-hero">
        <div class="hero-icon analysis">
          <el-icon :size="56"><Histogram /></el-icon>
        </div>
        <div class="hero-text">
          <h1>综合分析</h1>
          <p class="hero-desc">跨模块关联分析，生成综合报表与智能洞察。</p>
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
import { Histogram, DataBoard, Document, Opportunity, Setting } from '@element-plus/icons-vue'

const features = [
  { title: '跨模块分析', desc: '关联多模块数据进行交叉分析', icon: DataBoard },
  { title: '报表生成', desc: '自动汇总生成分析报表', icon: Document },
  { title: '智能洞察', desc: 'AI 辅助发现数据中的规律与异常', icon: Opportunity }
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
  background: linear-gradient(135deg, #a18cd1, #fbc2eb); color: #fff;
}
.hero-icon.analysis { background: linear-gradient(135deg, #a18cd1, #fbc2eb); }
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
.feature-card .el-icon { color: #a18cd1; margin-bottom: 12px; }
.feature-card h3 { font-size: 16px; font-weight: 600; color: #2c2c2c; margin: 0 0 8px; }
.feature-card p { font-size: 13px; color: #888; margin: 0; line-height: 1.5; }

.module-status {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  padding: 20px; color: #b8956a; font-size: 14px;
  background: rgba(255,255,255,0.6); border-radius: 12px;
  border: 1px dashed rgba(184,149,106,0.3);
}
</style>
