# 我的工具集合

个人开发的在线实用工具集合，方便日常使用。

## 文档

- **项目文档（组件 / 路由 / 公共接口 / 使用说明）**：见 `DOCUMENTATION.md`

## 功能特性

- 🛠️ 多个实用工具集成
- 🔒 密码保护访问
- 📱 响应式设计
- ⚡ 快速加载

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 部署到 GitHub Pages

1. 将代码推送到 GitHub 仓库
2. 在仓库设置中启用 GitHub Pages
3. 选择 `gh-pages` 分支或 `dist` 目录作为源
4. 访问 `https://你的用户名.github.io/hf-online-tools/`

## 工具列表

- JSON格式化工具
- Base64编码/解码
- URL编码/解码
- 文本统计工具
- 更多工具持续添加中...

## 如何新增一个工具（简要）

1. 在 `src/tools/` 新建工具组件（参考现有 `JsonFormatter.jsx` / `Base64Tool.jsx` 的布局与样式 `src/tools/ToolLayout.css`）
2. 在 `src/pages/Home.jsx` 的 `tools` 数组中添加入口
3. 在 `src/App.jsx` 的 `Routes` 中添加对应路由
4. 如需 GitHub Pages 部署，确认 `vite.config.js` 的 `base` 与仓库名一致

## 许可证

MIT

