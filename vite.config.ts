import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ChatTable：纯前端应用，无自有后端。
// API Key 只存在浏览器 localStorage，只发给用户自己填的模型服务商。
export default defineConfig({
  plugins: [react()],
})
