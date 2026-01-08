import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Auth from './components/Auth'
import Home from './pages/Home'
import JsonFormatter from './tools/JsonFormatter'
import Base64Tool from './tools/Base64Tool'
import UrlEncoder from './tools/UrlEncoder'
import TextStats from './tools/TextStats'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // 检查是否已经认证
    const authStatus = localStorage.getItem('isAuthenticated')
    if (authStatus === 'true') {
      setIsAuthenticated(true)
    }
    setIsLoading(false)
  }, [])

  const handleLogin = (password) => {
    // 这里设置你的密码，建议使用环境变量或更安全的认证方式
    const correctPassword = 'wanglei' // 请修改为你的密码
    
    if (password === correctPassword) {
      setIsAuthenticated(true)
      localStorage.setItem('isAuthenticated', 'true')
      return true
    }
    return false
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('isAuthenticated')
  }

  if (isLoading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />
  }

  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <h1>🛠️ 我的工具集合</h1>
          <button onClick={handleLogout} className="logout-btn">
            退出登录
          </button>
        </header>
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tools/json-formatter" element={<JsonFormatter />} />
            <Route path="/tools/base64" element={<Base64Tool />} />
            <Route path="/tools/url-encoder" element={<UrlEncoder />} />
            <Route path="/tools/text-stats" element={<TextStats />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <p>© 2024 我的工具集合 - 仅供个人使用</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App

