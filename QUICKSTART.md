# 快速开始

## 第一步：修改密码

**重要**：在开始使用前，请先修改登录密码！

打开 `src/App.jsx` 文件，找到第 26 行：

```javascript
const correctPassword = 'yourpassword123' // 请修改为你的密码
```

将 `'yourpassword123'` 改为你自己的密码。

## 第二步：安装依赖

```bash
cd D:\gitrepository\hf-online-tools
npm install
```

## 第三步：本地测试

```bash
npm run dev
```

浏览器会自动打开，或者访问 http://localhost:5173

## 第四步：发布到 GitHub

### 1. 在 GitHub 上创建新仓库

- 登录 GitHub
- 点击右上角的 "+" → "New repository"
- 仓库名称：`hf-online-tools`（或你喜欢的名称）
- 设置为 Public 或 Private（Private 更安全）
- 不要初始化 README、.gitignore 或 license（我们已经有了）

### 2. 初始化 Git 并推送代码

在项目目录下运行：

```bash
# 进入项目目录
cd D:\gitrepository\hf-online-tools

# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: 我的工具集合"

# 添加远程仓库（替换为你的用户名和仓库名）
git remote add origin https://github.com/你的用户名/hf-online-tools.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

### 3. 启用 GitHub Pages

1. 进入你的 GitHub 仓库
2. 点击 "Settings"（设置）
3. 左侧菜单找到 "Pages"
4. 在 "Source" 下选择 "GitHub Actions"
5. 保存设置

### 4. 等待部署完成

- GitHub Actions 会自动构建和部署
- 通常需要 2-5 分钟
- 在仓库的 "Actions" 标签页可以查看部署进度

### 5. 访问你的网站

部署完成后，访问：
```
https://你的用户名.github.io/hf-online-tools/
```

## 添加新工具

1. 在 `src/tools/` 目录下创建新的工具组件
2. 在 `src/pages/Home.jsx` 的 `tools` 数组中添加新工具信息
3. 在 `src/App.jsx` 中添加新路由

## 注意事项

- 密码存储在浏览器 localStorage 中，关闭浏览器后需要重新登录
- 密码验证是前端验证，如需更高安全性，建议使用后端服务
- 如果修改了仓库名称，记得更新 `vite.config.js` 中的 `base` 路径

