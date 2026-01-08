import { useState } from 'react'
import { Link } from 'react-router-dom'
import './ToolLayout.css'

function JsonFormatter() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  const formatJson = () => {
    try {
      setError('')
      if (!input.trim()) {
        setOutput('')
        return
      }
      const parsed = JSON.parse(input)
      const formatted = JSON.stringify(parsed, null, 2)
      setOutput(formatted)
    } catch (e) {
      setError('无效的JSON格式: ' + e.message)
      setOutput('')
    }
  }

  const minifyJson = () => {
    try {
      setError('')
      if (!input.trim()) {
        setOutput('')
        return
      }
      const parsed = JSON.parse(input)
      const minified = JSON.stringify(parsed)
      setOutput(minified)
    } catch (e) {
      setError('无效的JSON格式: ' + e.message)
      setOutput('')
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert('已复制到剪贴板！')
  }

  return (
    <div className="tool-layout">
      <div className="tool-header">
        <Link to="/" className="back-link">← 返回首页</Link>
        <h2>📄 JSON格式化工具</h2>
      </div>
      <div className="tool-content">
        <div className="input-section">
          <div className="section-header">
            <h3>输入</h3>
            <div className="action-buttons">
              <button onClick={formatJson} className="btn btn-primary">格式化</button>
              <button onClick={minifyJson} className="btn btn-secondary">压缩</button>
            </div>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="在此输入JSON数据..."
            className="textarea-input"
          />
        </div>
        <div className="output-section">
          <div className="section-header">
            <h3>输出</h3>
            {output && (
              <button
                onClick={() => copyToClipboard(output)}
                className="btn btn-small"
              >
                复制
              </button>
            )}
          </div>
          {error && <div className="error-message">{error}</div>}
          <textarea
            value={output}
            readOnly
            placeholder="格式化后的JSON将显示在这里..."
            className="textarea-output"
          />
        </div>
      </div>
    </div>
  )
}

export default JsonFormatter

