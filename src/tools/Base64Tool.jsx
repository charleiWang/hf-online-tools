import { useState } from 'react'
import { Link } from 'react-router-dom'
import './ToolLayout.css'

function Base64Tool() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState('encode') // encode or decode

  const encode = () => {
    try {
      const encoded = btoa(unescape(encodeURIComponent(input)))
      setOutput(encoded)
    } catch (e) {
      setOutput('编码失败: ' + e.message)
    }
  }

  const decode = () => {
    try {
      const decoded = decodeURIComponent(escape(atob(input)))
      setOutput(decoded)
    } catch (e) {
      setOutput('解码失败: 无效的Base64字符串')
    }
  }

  const handleProcess = () => {
    if (!input.trim()) {
      setOutput('')
      return
    }
    if (mode === 'encode') {
      encode()
    } else {
      decode()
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
        <h2>🔐 Base64编码/解码</h2>
      </div>
      <div className="tool-content">
        <div className="mode-selector">
          <button
            onClick={() => setMode('encode')}
            className={`mode-btn ${mode === 'encode' ? 'active' : ''}`}
          >
            编码
          </button>
          <button
            onClick={() => setMode('decode')}
            className={`mode-btn ${mode === 'decode' ? 'active' : ''}`}
          >
            解码
          </button>
        </div>
        <div className="input-section">
          <div className="section-header">
            <h3>{mode === 'encode' ? '原文' : 'Base64字符串'}</h3>
            <button onClick={handleProcess} className="btn btn-primary">
              {mode === 'encode' ? '编码' : '解码'}
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === 'encode' ? '输入要编码的文本...' : '输入Base64字符串...'}
            className="textarea-input"
          />
        </div>
        <div className="output-section">
          <div className="section-header">
            <h3>{mode === 'encode' ? 'Base64编码结果' : '解码结果'}</h3>
            {output && (
              <button
                onClick={() => copyToClipboard(output)}
                className="btn btn-small"
              >
                复制
              </button>
            )}
          </div>
          <textarea
            value={output}
            readOnly
            placeholder="结果将显示在这里..."
            className="textarea-output"
          />
        </div>
      </div>
    </div>
  )
}

export default Base64Tool

