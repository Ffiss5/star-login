# 更新日志

## 2026-05-24（数字荧光显示）
- 新增 `DigitalDisplay.vue` — 5×7 像素方格 Canvas 渲染，绿色荧光 (#00ff66)
- 倒计时月/天改为独立模块卡片：黑底 + 暗色网格 + 绿色数字
- 用户信息卡重构：头像放大(72px) + 名字在右侧 + 邮箱小字在名字下方

## 2026-05-24（axios 集成）
- 安装 axios，创建 `src/http.js`（全局实例 + 拦截器）
- 请求拦截器：自动从 localStorage 取 token 注入 `Authorization: Bearer <token>`
- 响应拦截器：自动解包 `{ code, msg, data }` → code===1 时返回 data
- LoginForm / RegisterForm / HomePage / ModulePage 全部 fetch → axios

## 2026-05-24（仪表盘重构）
- 修复头像不显示：`ing_head` 本地路径校验，非 http/https 则显示默认图标
- 导航栏右上角新增用户头像小标，点击跳回 /index
- 6 个导航模块改为跳转独立路由 `/module/:key`
- 新增 `ModulePage.vue` — 各模块独立页面（含 RainBackground + 面包屑导航）
- 仪表盘精简：移除模块选择区，仅保留倒计时 + 用户卡片（头像、姓名、邮箱）
- 退出按钮改为简短「退出」

## 2026-05-24（API 修正）
- 修正 LoginForm：登录响应从 `data.id/username` 改为嵌套 `result.data.id/username/token`
- 修正 HomePage：用户信息 API 从 `/index/{id}/{username}` 改为 `GET /api/indax?id={id}&username={username}`
- HomePage：头像字段从 `img_head` 改为 `ing_head`，新增 months 月数显示
- 登录成功时同时存储 token 到 localStorage，退出时清除

## 2026-05-21
- 登录/注册页面使用 Three.js 星空粒子背景（暗色），仪表盘使用 Canvas 方块雨背景（奶白）
- 登录表单输入框白底修复：在卡片父级设 Element Plus CSS 变量
- 仪表盘导航栏标题「大数据应用刷题平台」可点击返回 /index
- 登录成功后存储 userId/username 到 localStorage，仪表盘 onMounted 时调用用户信息接口
- 仪表盘展示用户信息卡片：头像、姓名、邮箱、倒计时

## 2026-05-21（早）
- 集成 Element Plus 登录/注册表单（el-input, el-button, el-form 校验）
- 安装 vue-router，添加 /login, /register, /index 三个路由
- 注册页：用户名、密码、确认密码，自定义密码一致性校验
- 注册成功弹窗 → 点确定跳转登录页
- 登录成功跳转 /index 仪表盘
- 仪表盘导航栏：logo + 6 个模块（离线数据处理、数据挖掘、数据采集与实时计算、数据可视化、向量数据库、综合分析）
- 登录/注册页面使用 Three.js 星空粒子（1.1 万点，橙→紫渐变），含鼠标视差
- 仪表盘使用 Canvas 2D 黑色方块下落雨粒
