import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 部署到 GitHub Pages 时站点在 /<仓库名>/ 子路径下，
  // 用相对路径 './' 让所有 JS/CSS 引用都相对于页面自身，避免白屏 404。
  base: './',
})
