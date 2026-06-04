<template>
  <ModuleLayout title="离线数据处理">
    <div class="module-page">
      <div class="module-hero">
        <div class="hero-icon">
          <el-icon :size="56"><DataAnalysis /></el-icon>
        </div>
        <div class="hero-text">
          <h1>离线数据处理</h1>
          <p class="hero-desc">批量处理大规模离线数据，支持 ETL 管道、数据清洗与格式转换。</p>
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
import { DataAnalysis, Document, Filter, Refresh, FolderOpened, Setting } from '@element-plus/icons-vue'

const features = [
  { title: 'ETL 管道', desc: '数据抽取、转换、加载全流程管理', icon: Document },
  { title: '数据清洗', desc: '去重、补全、格式标准化', icon: Filter },
  { title: '格式转换', desc: 'CSV、JSON、Parquet 等多格式互转', icon: Refresh },
  { title: '批量调度', desc: '定时任务与工作流编排', icon: FolderOpened }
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
  background: linear-gradient(135deg, #667eea, #764ba2); color: #fff;
}
.hero-text h1 { font-size: 28px; font-weight: 700; color: #2c2c2c; margin: 0 0 8px; }
.hero-desc { color: #777; font-size: 15px; line-height: 1.6; margin: 0; }

.module-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;
  margin-bottom: 28px;
}
.feature-card {
  background: rgba(255,255,255,0.82); backdrop-filter: blur(20px);
  border: 1px solid rgba(0,0,0,0.06); border-radius: 16px;
  padding: 28px; transition: transform 0.2s, box-shadow 0.2s;
}
.feature-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.08); }
.feature-card .el-icon { color: #667eea; margin-bottom: 12px; }
.feature-card h3 { font-size: 16px; font-weight: 600; color: #2c2c2c; margin: 0 0 8px; }
.feature-card p { font-size: 13px; color: #888; margin: 0; line-height: 1.5; }

.module-status {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  padding: 20px; color: #b8956a; font-size: 14px;
  background: rgba(255,255,255,0.6); border-radius: 12px;
  border: 1px dashed rgba(184,149,106,0.3);
}
</style>
