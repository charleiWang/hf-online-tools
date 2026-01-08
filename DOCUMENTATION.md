# 项目文档（Public API / Components / Usage）

本项目是一个基于 **Vite + React + React Router** 的前端单页应用（SPA），提供若干在线工具页面，并通过一个简单的“前端密码”进行访问控制。

> 说明：这里的“公共 API”指 **仓库对外导出的模块入口**（默认导出的 React 组件、路由入口、约定的浏览器存储键等）。项目不对外提供独立的 npm 库函数，因此公共 API 主要体现在组件与路由上。

---

## 快速开始（运行 / 构建 / 预览）

### 本地运行

```bash
npm install
npm run dev
```

默认访问：`http://localhost:5173`

### 构建与预览

```bash
npm run build
npm run preview
```

---

## 目录结构与入口点

- **HTML 入口**：`index.html`
  - 提供 `#root` 容器，并加载 `src/main.jsx`
- **应用入口**：`src/main.jsx`
  - React 挂载点：`ReactDOM.createRoot(...).render(<App />)`
- **应用根组件**：`src/App.jsx`
  - 认证（Auth）/路由（Routes）/登出等核心逻辑均在此

---

## 公共 API 总览（Exports Index）

以下为项目中主要的“对外导出入口”（均为默认导出组件）：

- **`App`**（默认导出）：`src/App.jsx`
- **`Auth`**（默认导出）：`src/components/Auth.jsx`
- **`Home`**（默认导出）：`src/pages/Home.jsx`
- **`JsonFormatter`**（默认导出）：`src/tools/JsonFormatter.jsx`
- **`Base64Tool`**（默认导出）：`src/tools/Base64Tool.jsx`
- **`UrlEncoder`**（默认导出）：`src/tools/UrlEncoder.jsx`
- **`TextStats`**（默认导出）：`src/tools/TextStats.jsx`

> CSS 文件（如 `src/tools/ToolLayout.css`）为样式资源，不作为 JS 公共 API。

---

## 路由（Routes）与页面导航

路由在 `src/App.jsx` 中定义，当前路径约定如下：

- **`/`**：工具列表首页（`<Home />`）
- **`/tools/json-formatter`**：JSON 格式化工具（`<JsonFormatter />`）
- **`/tools/base64`**：Base64 编码/解码（`<Base64Tool />`）
- **`/tools/url-encoder`**：URL 编码/解码（`<UrlEncoder />`）
- **`/tools/text-stats`**：文本统计（`<TextStats />`）
- **`*`**：其它路径统一重定向回 `/`

工具页内均提供“返回首页”的 `<Link to="/" />`。

---

## 认证/鉴权约定（前端密码 + localStorage）

### 核心机制

应用根组件 `App` 使用 `localStorage` 记录已登录状态：

- **Key**：`isAuthenticated`
- **Value**：字符串 `'true'` 表示已认证
- 登出会移除该 key

### 密码校验位置

`src/App.jsx` 中 `handleLogin(password)` 负责校验密码。当前实现为**前端硬编码密码**：

- 通过 `password === correctPassword` 判定成功
- 成功后会写入 `localStorage.setItem('isAuthenticated', 'true')`

### 安全提示（重要）

该认证方式仅用于“轻量阻挡误入”，并不具备真正的安全性：

- 密码在前端可被查看/篡改（打包后仍可被逆向）
- localStorage 也可手动写入从而绕过

如果需要更高安全性，应引入后端认证或使用更稳妥的访问控制方案。

---

## 组件文档（Public Components）

### `App`（`src/App.jsx`）

**类型**：应用根组件（Root Component）

**Props**：无

**职责**：

- **加载阶段**：启动时读取 `localStorage.isAuthenticated` 决定是否已登录
- **未登录**：渲染 `<Auth onLogin={handleLogin} />`
- **已登录**：渲染 `BrowserRouter + Routes` 及全局 Header/Footer
- **登出**：按钮触发 `handleLogout()`，移除 `localStorage.isAuthenticated`

**关键内部函数**（属于组件内部实现，但对理解行为很重要）：

- `handleLogin(password: string): boolean`
  - 返回 `true/false` 表示登录是否成功
  - 成功会设置 state 并写入 localStorage
- `handleLogout(): void`
  - 清理认证状态

**使用示例（作为应用入口）**：

```jsx
// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

---

### `Auth`（`src/components/Auth.jsx`）

**类型**：登录页组件（Authentication UI）

**Props**：

- **`onLogin`**：`(password: string) => boolean`
  - 返回 `true`：表示密码正确
  - 返回 `false`：表示密码错误，组件会展示错误文案并清空输入框

**行为说明**：

- 表单提交时会：
  - 阻止默认提交（`e.preventDefault()`）
  - 显示“验证中...” loading 状态（用 `setTimeout(..., 300)` 模拟延迟）
  - 调用 `onLogin(password)` 决定是否成功

**集成示例**：

```jsx
import Auth from './components/Auth'

function MyGate() {
  const onLogin = (pwd) => pwd === 'my-password'
  return <Auth onLogin={onLogin} />
}
```

> 注意：`Auth` 不负责存储登录态；登录态由调用方（当前为 `App`）决定并持久化。

---

### `Home`（`src/pages/Home.jsx`）

**类型**：工具入口列表页（Tool Directory）

**Props**：无

**职责**：

- 渲染工具列表卡片
- 使用 `react-router-dom` 的 `<Link />` 跳转到工具页

**工具列表来源**：

- `Home.jsx` 顶部 `tools` 常量数组，字段约定：
  - `id`: string
  - `name`: string
  - `description`: string
  - `icon`: string（emoji）
  - `path`: string（路由路径）

---

## 工具页组件文档（Tools）

所有工具页组件都遵循相同布局习惯：

- 顶部 Header：返回首页链接 + 标题
- 输入区：用户输入 textarea
- 输出区/结果区：只读 textarea 或统计卡片
- 复制：通过 `navigator.clipboard.writeText(...)` 实现（部分工具）

### `JsonFormatter`（`src/tools/JsonFormatter.jsx`）

**功能**：

- JSON 格式化（美化）：`JSON.stringify(obj, null, 2)`
- JSON 压缩（minify）：`JSON.stringify(obj)`
- 输入无效时展示错误信息

**关键内部函数**：

- `formatJson()`
  - 空输入：清空输出
  - 非法 JSON：显示错误并清空输出
- `minifyJson()`
  - 行为与 `formatJson` 类似，但输出为压缩 JSON
- `copyToClipboard(text)`
  - 写入剪贴板并 `alert('已复制到剪贴板！')`

**示例输入**：

```json
{"a":1,"b":[true,{"c":"中文"}]}
```

**示例输出（格式化）**：

```json
{
  "a": 1,
  "b": [
    true,
    {
      "c": "中文"
    }
  ]
}
```

---

### `Base64Tool`（`src/tools/Base64Tool.jsx`）

**功能**：Base64 编码/解码（支持“编码/解码模式切换”）

**模式**：

- `mode = 'encode'`：把输入文本编码为 Base64
- `mode = 'decode'`：把输入 Base64 解码为文本

**关键内部函数**：

- `encode()`
  - 使用：`btoa(unescape(encodeURIComponent(input)))`
  - 目的：尽量兼容 Unicode（避免 `btoa` 仅支持 Latin1 的限制）
- `decode()`
  - 使用：`decodeURIComponent(escape(atob(input)))`
  - 输入非法 Base64 会提示：`解码失败: 无效的Base64字符串`

**注意事项**：

- `escape/unescape` 在 Web 标准中已不推荐使用，但在许多浏览器仍可工作；若未来需要更稳健的 Unicode Base64，可改用 `TextEncoder/TextDecoder` 实现。
- 复制功能依赖 `navigator.clipboard`（需要安全上下文 https 或 localhost）。

---

### `UrlEncoder`（`src/tools/UrlEncoder.jsx`）

**功能**：URL 编码/解码（`encodeURIComponent` / `decodeURIComponent`）

**模式**：

- `encode`：对输入进行 URL 编码
- `decode`：对输入进行 URL 解码（非法编码会报错并提示）

**关键内部函数**：

- `encode()`: `encodeURIComponent(input)`
- `decode()`: `decodeURIComponent(input)`
- `handleProcess()`: 根据模式分发
- `copyToClipboard(text)`: 写入剪贴板并提示

**示例**：

- 输入：`https://example.com?q=中文 &x=1`
- 编码输出：`https%3A%2F%2Fexample.com%3Fq%3D%E4%B8%AD%E6%96%87%20%26x%3D1`

---

### `TextStats`（`src/tools/TextStats.jsx`）

**功能**：根据输入文本计算统计值并以卡片展示

**统计字段（当前实现）**：

- `characters`：字符数（含空格）= `input.length`
- `charactersNoSpaces`：字符数（不含空白）= `input.replace(/\s/g, '').length`
- `words`：单词数（按空白分割）= `input.trim().split(/\s+/).length`
- `lines`：行数（按 `\n` 分割）= `input.split('\n').length`
- `paragraphs`：段落数（按空行分割）= `input.trim().split(/\n\s*\n/).length`
- `sentences`：句子数（按 `. ! ?` 粗略切分）= `input.trim().split(/[.!?]+/).filter(...)`

**注意事项**：

- 单词/句子/段落的定义是“近似规则”，不适用于所有语言学场景（例如中文分词、缩写、特殊符号等）。

---

## 浏览器 API 依赖与兼容性

- **剪贴板**：`navigator.clipboard.writeText`
  - 可能要求 HTTPS 或 localhost
  - 在部分受限环境（某些 iframe、企业策略）可能不可用
- **Base64**：`btoa/atob`
  - 原生仅支持 Latin1；当前项目通过 `encodeURIComponent/unescape` 等方式做了兼容处理

---

## 如何新增一个工具（扩展点）

新增工具通常需要改 2 处（必要时 3 处）：

### 1) 新建工具组件

在 `src/tools/` 下新增一个组件文件，例如 `src/tools/MyTool.jsx`：

```jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './ToolLayout.css'

export default function MyTool() {
  const [input, setInput] = useState('')
  return (
    <div className="tool-layout">
      <div className="tool-header">
        <Link to="/" className="back-link">← 返回首页</Link>
        <h2>🧰 我的新工具</h2>
      </div>
      <div className="tool-content">
        <div className="input-section">
          <div className="section-header">
            <h3>输入</h3>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="textarea-input"
          />
        </div>
      </div>
    </div>
  )
}
```

### 2) 在首页工具列表中添加入口

编辑 `src/pages/Home.jsx` 的 `tools` 数组，加入：

```js
{
  id: 'my-tool',
  name: '我的新工具',
  description: '一句话描述',
  icon: '🧰',
  path: '/tools/my-tool'
}
```

### 3) 在路由中注册页面

编辑 `src/App.jsx`：

- import 新工具组件
- 添加 `<Route path="/tools/my-tool" element={<MyTool />} />`

---

## 部署说明（GitHub Pages）

### Vite base 路径

`vite.config.js` 中的 `base` 用于 GitHub Pages 子路径部署（默认与仓库名一致）：

- 仓库名为 `hf-online-tools` 时：`base: '/hf-online-tools/'`
- 如果你改了仓库名，务必同步修改该值，否则静态资源路径会错误。

### GitHub Actions 工作流

`.github/workflows/deploy.yml` 会在推送到 `main` 分支时自动：

- `npm ci`
- `npm run build`
- 上传 `dist/`
- 发布到 GitHub Pages

---

## 常见问题（FAQ）

### 1) 为什么刷新页面后还保持登录？

因为登录态写入了 `localStorage.isAuthenticated = 'true'`，关闭标签页/刷新不会清除；点击“退出登录”会移除该 key。

### 2) 为什么我点“复制”没反应？

剪贴板 API 可能在非 HTTPS 环境不可用；本地开发一般没问题（localhost）。如果浏览器禁用了权限，也会失败。

### 3) 如何修改登录密码？

在 `src/App.jsx` 中找到 `correctPassword` 并替换为你的密码（更推荐使用环境变量/后端认证以提升安全性）。

