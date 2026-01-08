import { useState } from 'react'
import './Auth.css'

function Auth({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // 模拟验证延迟
    setTimeout(() => {
      const success = onLogin(password)
      if (!success) {
        setError('密码错误，请重试')
        setPassword('')
      }
      setIsLoading(false)
    }, 300)
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-header">
          <h1>🔒 工具集合</h1>
          <p>请输入密码以访问工具</p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="password">密码</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入密码"
              required
              autoFocus
              disabled={isLoading}
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? '验证中...' : '登录'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Auth

