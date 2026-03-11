import axios from 'axios'
import { apiConfig } from './config'

const request = axios.create({
  baseURL: apiConfig.baseURL,
  timeout: 60000
})

request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error?.response?.data?.message || error.message || '请求失败'
    return Promise.reject(new Error(message))
  }
)

export default request