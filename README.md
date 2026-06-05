# 大数据应用刷题平台

一个基于 Vue 3 的大数据学习与刷题平台前端，提供用户注册登录、模块化学习路径和倒计时等功能。

## 技术栈

| 技术 | 说明 |
|------|------|
| **Vue 3** | 前端框架，使用 Composition API (`<script setup>`) |
| **Vite 8** | 构建工具，开发服务器 + 生产打包 |
| **Vue Router 4** | 前端路由，Hash 模式 |
| **Element Plus** | UI 组件库（表单、按钮、图标等） |
| **Axios** | HTTP 请求封装，含 Token 拦截器 |
| **Three.js** | 3D 渲染（星空 / 太空背景动效） |

## 项目结构

```
bigdataVue/
├── public/                  # 静态资源
│   ├── favicon.svg
│   ├── icons.svg
│   └── logo.png
├── src/
│   ├── components/          # 通用组件
│   │   ├── DigitalDisplay.vue    # 数字展示组件
│   │   ├── LoginForm.vue         # 登录表单
│   │   ├── RegisterForm.vue      # 注册表单
│   │   ├── RainBackground.vue    # 雨滴背景动效
│   │   ├── SpaceBackground.vue   # 太空背景动效
│   │   └── StarBackground.vue    # 星空背景动效
│   ├── views/               # 页面视图
│   │   ├── HomePage.vue          # 首页（用户信息 + 倒计时）
│   │   ├── ModuleLayout.vue      # 模块通用布局
│   │   ├── ModulePage.vue        # 模块页面
│   │   ├── OfflineModule.vue     # 离线数据处理模块
│   │   ├── MiningModule.vue      # 数据挖掘模块
│   │   ├── RealtimeModule.vue    # 数据采集与实时计算模块
│   │   ├── VisualModule.vue      # 数据可视化模块
│   │   ├── VectorModule.vue      # 向量数据库模块
│   │   └── AnalysisModule.vue    # 综合分析模块
│   ├── router/
│   │   └── index.js              # 路由配置
│   ├── http.js              # Axios 封装（Token 注入 + 403 拦截）
│   ├── main.js              # 应用入口
│   ├── App.vue              # 根组件
│   └── style.css            # 全局样式
├── index.html               # HTML 入口
├── vite.config.js           # Vite 配置（代理 /api → localhost:5698）
└── package.json
```

## 功能模块

- **用户系统** — 注册、登录、JWT Token 鉴权、退出登录
- **首页** — 用户信息展示、头像、比赛倒计时
- **离线数据处理** — ETL 管道、数据清洗、格式转换、批量调度
- **数据挖掘** — 关联规则、聚类分析、分类算法、特征工程
- **数据采集与实时计算** — Kafka/Flume 数据源接入、Flink 流式计算、实时告警
- **数据可视化** — 图表展示与数据看板
- **向量数据库** — 向量存储与检索
- **综合分析** — 多维度数据分析

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器（默认端口 3000）
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

## 后端接口

开发模式下，前端通过 Vite proxy 将 `/api` 请求转发到 `http://localhost:5698`。

主要接口：
- `POST /api/login` — 用户登录
- `POST /api/register` — 用户注册
- `GET /api/index` — 获取首页用户信息

## 浏览器背景动效

登录页使用 Three.js 渲染太空粒子背景，首页使用 CSS 雨滴动效，营造沉浸式体验。
