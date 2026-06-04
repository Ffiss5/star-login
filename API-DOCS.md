# 大数据应用刷题平台 — 后端接口开发文档

> 基础地址: `http://localhost:5698`
> 前端代理: Vite 开发服务器将 `/api` 代理到此地址
> 认证方式: JWT Bearer Token（Header: `Authorization: Bearer <token>`）

---

## 全局约定

### 响应格式

```json
{
  "code": 1,       // 1=成功, 0=失败
  "msg": "操作成功", // 提示信息
  "data": { ... }   // 业务数据（成功时）
}
```

### 错误码

| code | 含义 |
|------|------|
| 1 | 成功 |
| 0 | 失败 |
| 401 | 未登录 / Token 过期 |
| 403 | 无权限 |

### 分页参数（通用）

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| page | int | 否 | 页码，默认 1 |
| pageSize | int | 否 | 每页条数，默认 20 |

### 分页响应（通用）

```json
{
  "code": 1,
  "msg": "ok",
  "data": {
    "list": [],
    "total": 100,
    "page": 1,
    "pageSize": 20
  }
}
```

---

## 一、已有接口（需确认）

### 1.1 用户登录

```
POST /api/login
```

**请求体：**

```json
{
  "username": "string",
  "password": "string"
}
```

**响应 data：**

```json
{
  "id": 1,
  "username": "zhangsan",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

---

### 1.2 用户注册

```
POST /api/login/register
```

**请求体：**

```json
{
  "username": "string",
  "password": "string"
}
```

**响应 data：**

```json
"注册成功"
```

---

### 1.3 首页用户信息

```
GET /api/index?id=1&username=zhangsan
```

**响应 data：**

```json
{
  "name": "张三",
  "email": "zhangsan@example.com",
  "ing_head": "https://xxx.com/avatar.jpg",
  "months": 2,
  "days": 15
}
```

---

## 二、六个刷题模块通用接口

### 2.1 获取模块题目列表

```
GET /api/module/{moduleKey}/questions
```

**路径参数：**

| 参数 | 说明 |
|------|------|
| moduleKey | 模块标识：`offline` / `mining` / `realtime` / `visual` / `vector` / `analysis` |

**查询参数：**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| page | int | 否 | 页码 |
| pageSize | int | 否 | 每页条数 |
| difficulty | int | 否 | 难度筛选：1=简单 2=中等 3=困难 |
| keyword | string | 否 | 关键词搜索 |

**响应 data：**

```json
{
  "list": [
    {
      "id": 101,
      "title": "使用 MapReduce 实现 WordCount",
      "difficulty": 1,
      "tags": ["MapReduce", "Hadoop"],
      "totalCount": 320,
      "correctRate": 0.72
    }
  ],
  "total": 50,
  "page": 1,
  "pageSize": 20
}
```

---

### 2.2 获取题目详情

```
GET /api/module/{moduleKey}/questions/{questionId}
```

**响应 data：**

```json
{
  "id": 101,
  "title": "使用 MapReduce 实现 WordCount",
  "difficulty": 1,
  "tags": ["MapReduce", "Hadoop"],
  "content": "题目描述（支持 Markdown）...",
  "options": [
    { "key": "A", "text": "选项A内容" },
    { "key": "B", "text": "选项B内容" },
    { "key": "C", "text": "选项C内容" },
    { "key": "D", "text": "选项D内容" }
  ],
  "answer": "A",
  "explanation": "解析说明（支持 Markdown）..."
}
```

> ⚠️ `answer` 和 `explanation` 字段仅在用户提交后返回，未作答时不返回这两个字段。

---

### 2.3 提交答案

```
POST /api/module/{moduleKey}/questions/{questionId}/submit
```

**请求体：**

```json
{
  "userId": 1,
  "answer": "A"
}
```

**响应 data：**

```json
{
  "correct": true,
  "answer": "A",
  "explanation": "WordCount 是 MapReduce 的经典入门案例...",
  "userAnswer": "A"
}
```

---

### 2.4 获取模块统计

```
GET /api/module/{moduleKey}/stats?userId=1
```

**响应 data：**

```json
{
  "totalQuestions": 50,
  "completed": 12,
  "correct": 9,
  "accuracy": 0.75,
  "difficultyStats": {
    "easy":   { "total": 20, "completed": 8, "correct": 7 },
    "medium": { "total": 20, "completed": 3, "correct": 2 },
    "hard":   { "total": 10, "completed": 1, "correct": 0 }
  }
}
```

---

### 2.5 获取用户做题记录

```
GET /api/module/{moduleKey}/records?userId=1&page=1&pageSize=20
```

**响应 data：**

```json
{
  "list": [
    {
      "questionId": 101,
      "title": "使用 MapReduce 实现 WordCount",
      "difficulty": 1,
      "userAnswer": "A",
      "correctAnswer": "A",
      "isCorrect": true,
      "submittedAt": "2026-05-30T12:00:00Z"
    }
  ],
  "total": 12,
  "page": 1,
  "pageSize": 20
}
```

---

## 三、各模块路由汇总

六个模块共用同一套接口结构，通过 `moduleKey` 区分：

| 模块 | moduleKey | 说明 |
|------|-----------|------|
| 离线数据处理 | `offline` | Hadoop、Hive、Spark 批处理 |
| 数据挖掘 | `mining` | 分类、聚类、关联规则 |
| 数据采集与实时计算 | `realtime` | Kafka、Flink、Flume |
| 数据可视化 | `visual` | ECharts、大屏、仪表盘 |
| 向量数据库 | `vector` | Milvus、Faiss、语义搜索 |
| 综合分析 | `analysis` | 跨模块综合题 |

**完整路由表：**

```
GET    /api/module/{moduleKey}/questions              题目列表
GET    /api/module/{moduleKey}/questions/{id}         题目详情
POST   /api/module/{moduleKey}/questions/{id}/submit  提交答案
GET    /api/module/{moduleKey}/stats?userId=          模块统计
GET    /api/module/{moduleKey}/records?userId=        做题记录
```

---

## 四、数据库表设计建议

### users 用户表

```sql
CREATE TABLE users (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  username    VARCHAR(50) UNIQUE NOT NULL,
  password    VARCHAR(255) NOT NULL,       -- bcrypt 哈希
  name        VARCHAR(50),
  email       VARCHAR(100),
  ing_head    VARCHAR(500),                -- 头像 URL
  created_at  DATETIME DEFAULT NOW()
);
```

### questions 题目表

```sql
CREATE TABLE questions (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  module_key  VARCHAR(20) NOT NULL,        -- offline/mining/realtime/visual/vector/analysis
  title       VARCHAR(200) NOT NULL,
  content     TEXT NOT NULL,               -- 题目描述（Markdown）
  difficulty  TINYINT NOT NULL DEFAULT 1,  -- 1=简单 2=中等 3=困难
  tags        VARCHAR(500),                -- JSON 数组
  options     TEXT,                        -- JSON: [{"key":"A","text":"..."}]
  answer      VARCHAR(10) NOT NULL,        -- 正确答案
  explanation TEXT,                        -- 解析（Markdown）
  created_at  DATETIME DEFAULT NOW(),
  INDEX idx_module (module_key),
  INDEX idx_difficulty (difficulty)
);
```

### user_answers 做题记录表

```sql
CREATE TABLE user_answers (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  user_id     INT NOT NULL,
  question_id INT NOT NULL,
  user_answer VARCHAR(10) NOT NULL,
  is_correct  TINYINT NOT NULL,            -- 0=错 1=对
  submitted_at DATETIME DEFAULT NOW(),
  INDEX idx_user_question (user_id, question_id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (question_id) REFERENCES questions(id)
);
```

---

## 五、注意事项

1. **模块 key 必须校验** — 只允许上述 6 个值，防止 SQL 注入
2. **题目详情的 answer/explanation** — 未作答时不返回，防止前端泄露答案
3. **正确率** — 从 `user_answers` 表实时计算，或定时缓存到 `questions` 表
4. **倒计时** — `/api/index` 返回的 `months` / `days` 是比赛截止日期的剩余时间，需配置比赛截止日期
5. **Token 过期** — 返回 403，前端自动跳转登录页
