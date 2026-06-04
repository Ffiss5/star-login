import axios from 'axios'
import { ElMessage } from 'element-plus'

const http = axios.create({
  timeout: 10000
})

// request interceptor — inject Bearer token
http.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, error => Promise.reject(error))

// response interceptor — unwrap { code, msg, data } + 403 guard
http.interceptors.response.use(response => {
  const body = response.data
  if (body && typeof body.code !== 'undefined') {
    if (body.code === 1) {
      return body.data
    }
    return Promise.reject(new Error(body.msg || '请求失败'))
  }
  return body
}, error => {
  if (error.response && error.response.status === 403) {
    localStorage.removeItem('userId')
    localStorage.removeItem('username')
    localStorage.removeItem('token')
    ElMessage.warning('登录过时，请重新登录')
    window.location.hash = '#/'
  }
  return Promise.reject(error)
})

export default http
