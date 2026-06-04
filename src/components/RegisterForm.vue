<template>
  <div class="app-wrapper">
    <SpaceBackground />
    <div class="login-overlay">
      <div class="login-card">
        <h2 class="login-title">注册账号</h2>
        <p class="login-subtitle">大数据应用刷题平台</p>

        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-position="top"
          @submit.prevent="handleRegister"
          class="login-form"
        >
          <el-form-item prop="username">
            <el-input
              v-model="form.username"
              placeholder="请输入用户名"
              :prefix-icon="User"
              size="large"
              clearable
            />
          </el-form-item>

          <el-form-item prop="password">
            <el-input
              v-model="form.password"
              type="password"
              placeholder="请输入密码"
              :prefix-icon="Lock"
              size="large"
              show-password
            />
          </el-form-item>

          <el-form-item prop="confirmPassword">
            <el-input
              v-model="form.confirmPassword"
              type="password"
              placeholder="请再次输入密码"
              :prefix-icon="Lock"
              size="large"
              show-password
            />
          </el-form-item>

          <el-form-item>
            <el-button
              type="primary"
              size="large"
              :loading="loading"
              native-type="submit"
              class="login-btn"
              round
            >
              {{ loading ? '注册中...' : '注 册' }}
            </el-button>
          </el-form-item>

          <div class="form-footer">
            已有账号？<el-link type="primary" :underline="false" @click="$router.push('/')">返回登录</el-link>
          </div>
        </el-form>

        <p class="login-tip" v-if="errorMsg">{{ errorMsg }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import SpaceBackground from './SpaceBackground.vue'
import http from '../http.js'

const router = useRouter()
const formRef = ref(null)

const form = reactive({
  username: '',
  password: '',
  confirmPassword: ''
})

const validateConfirmPassword = (_rule, value, callback) => {
  if (value !== form.password) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

const loading = ref(false)
const errorMsg = ref('')

async function handleRegister() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  loading.value = true
  errorMsg.value = ''

  try {
    const data = await http.post('/api/login/register', {
      username: form.username,
      password: form.password
    })
    const msg = typeof data === 'string' ? data : (data.message || data.msg || '注册成功')

    ElMessageBox.alert(msg, '注册成功', {
      confirmButtonText: '确定',
      type: 'success',
      center: true
    }).then(() => {
      router.push('/')
    })
  } catch (err) {
    errorMsg.value = err.message || '网络错误，请稍后重试'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 80px;
  z-index: 10;
  pointer-events: none;
}

.login-card {
  --el-fill-color-blank: rgba(255, 255, 255, 0.07);
  --el-input-bg-color: rgba(255, 255, 255, 0.07);
  --el-bg-color-overlay: rgba(30, 20, 60, 0.9);
  background: rgba(20, 10, 40, 0.75);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  padding: 44px 40px;
  width: 400px;
  max-width: 90vw;
  pointer-events: auto;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.5);
}

.login-title {
  text-align: center;
  color: #fff;
  font-size: 26px;
  font-weight: 600;
  margin: 0 0 6px;
  letter-spacing: 2px;
}

.login-subtitle {
  text-align: center;
  color: rgba(255, 255, 255, 0.45);
  font-size: 13px;
  margin: 0 0 36px;
}

.login-form {
  display: flex;
  flex-direction: column;
}

:deep(.el-input__wrapper) {
  background-color: rgba(255, 255, 255, 0.07) !important;
  border: 1px solid rgba(255, 255, 255, 0.12) !important;
  box-shadow: none !important;
  border-radius: 10px;
}
:deep(.el-input__inner) {
  background-color: transparent !important;
  color: #fff !important;
}
:deep(.el-input) {
  --el-fill-color-blank: transparent;
}
:deep(.el-input__inner::placeholder) {
  color: rgba(255, 255, 255, 0.35) !important;
}
:deep(.el-input__wrapper:hover) {
  border-color: rgba(160, 120, 255, 0.5) !important;
}
:deep(.el-input__wrapper.is-focus) {
  border-color: rgba(160, 120, 255, 0.7) !important;
}
:deep(.el-input__prefix) {
  color: rgba(255, 255, 255, 0.4);
}
:deep(.el-input__suffix) {
  color: rgba(255, 255, 255, 0.4);
}

:deep(.el-form-item__label) {
  display: none;
}
:deep(.el-form-item) {
  margin-bottom: 18px;
}
:deep(.el-form-item__error) {
  font-size: 12px;
  padding-top: 2px;
}

.login-btn {
  width: 100%;
  --el-button-bg-color: #a078ff;
  --el-button-border-color: #a078ff;
  --el-button-hover-bg-color: #b893ff;
  --el-button-hover-border-color: #b893ff;
  --el-button-active-bg-color: #8c62e8;
  font-size: 16px;
  letter-spacing: 4px;
}

.form-footer {
  text-align: center;
  color: rgba(255, 255, 255, 0.45);
  font-size: 13px;
  margin-top: 8px;
}

.login-tip {
  text-align: center;
  color: #f56c6c;
  font-size: 13px;
  margin: 12px 0 0;
}
</style>
