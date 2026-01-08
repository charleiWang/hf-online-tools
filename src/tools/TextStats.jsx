import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './ToolLayout.css'

function TextStats() {
  const [input, setInput] = useState('')

  const stats = {
    characters: input.length,
    charactersNoSpaces: input.replace(/\s/g, '').length,
    words: input.trim() ? input.trim().split(/\s+/).length : 0,
    lines: input ? input.split('\n').length : 0,
    paragraphs: input.trim() ? input.trim().split(/\n\s*\n/).length : 0,
    sentences: input.trim() ? input.trim().split(/[.!?]+/).filter(s => s.trim()).length : 0
  }

  return (
    <div className="tool-layout">
      <div className="tool-header">
        <Link to="/" className="back-link">← 返回首页</Link>
        <h2>📊 文本统计工具</h2>
      </div>
      <div className="tool-content">
        <div className="input-section">
          <div className="section-header">
            <h3>输入文本</h3>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="在此输入要统计的文本..."
            className="textarea-input"
            style={{ minHeight: '300px' }}
          />
        </div>
        <div className="stats-section">
          <h3>统计结果</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{stats.characters}</div>
              <div className="stat-label">字符数（含空格）</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.charactersNoSpaces}</div>
              <div className="stat-label">字符数（不含空格）</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.words}</div>
              <div className="stat-label">单词数</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.lines}</div>
              <div className="stat-label">行数</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.paragraphs}</div>
              <div className="stat-label">段落数</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.sentences}</div>
              <div className="stat-label">句子数</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TextStats

