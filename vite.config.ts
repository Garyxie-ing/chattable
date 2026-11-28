import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 只为读取构建期环境变量（GITHUB_PAGES），不引入 @types/node。
declare const process: { env: Record<string, string | undefined> }

// ChatTable：纯前端应用，无自有后端。
// API Key 只存在浏览器 localStorage，只发给用户自己填的模型服务商。
// Tauri 桌面版用固定端口 1420（tauri.conf.json 的 devUrl 与之对应）。
// GitHub Pages 部署时（GITHUB_PAGES=true），资源路径以 /chattable/ 开头；
// 本地开发和 Vercel / Netlify 部署时仍用根路径。
export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/chattable/' : '/',
  plugins: [react()],
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
  },
})
