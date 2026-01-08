# 部署指南

## 本地开发

1. 安装依赖：
```bash
cd D:\gitrepository\hf-online-tools
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 访问 http://localhost:5173

## 修改密码

在 `src/App.jsx` 文件中找到以下行并修改密码：

```javascript
const correctPassword = 'yourpassword123' // 修改这里的密码
```

## 发布到 GitHub Pages

### 方法一：使用 GitHub Actions（推荐）

1. 在 GitHub 上创建新仓库（例如：`hf-online-tools`）

2. 将代码推送到 GitHub：
```bash
cd D:\gitrepository\hf-online-tools
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/hf-online-tools.git
git push -u origin main
```

3. 在 GitHub 仓库设置中：
   - 进入 Settings → Pages
   - Source 选择 "GitHub Actions"
   - 保存设置

4. GitHub Actions 会自动构建并部署你的应用

5. 访问地址：`https://你的用户名.github.io/hf-online-tools/`

### 方法二：手动部署

1. 构建项目：
```bash
npm run build
```

2. 安装 gh-pages：
```bash
npm install --save-dev gh-pages
```

3. 在 `package.json` 中添加部署脚本：
```json
"scripts": {
  "deploy": "gh-pages -d dist"
}
```

4. 运行部署：
```bash
npm run deploy
```

## 注意事项

- 确保 `vite.config.js` 中的 `base` 路径与你的仓库名称匹配
- 密码保护是前端验证，如需更高安全性，建议使用后端认证
- 首次部署可能需要几分钟时间

