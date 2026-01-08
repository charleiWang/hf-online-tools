import { Link } from 'react-router-dom'
import './Home.css'

const tools = [
  {
    id: 'json-formatter',
    name: 'JSON格式化工具',
    description: '格式化、验证和美化JSON数据',
    icon: '📄',
    path: '/tools/json-formatter'
  },
  {
    id: 'base64',
    name: 'Base64编码/解码',
    description: 'Base64编码和解码工具',
    icon: '🔐',
    path: '/tools/base64'
  },
  {
    id: 'url-encoder',
    name: 'URL编码/解码',
    description: 'URL编码和解码工具',
    icon: '🔗',
    path: '/tools/url-encoder'
  },
  {
    id: 'text-stats',
    name: '文本统计工具',
    description: '统计文本的字数、字符数等信息',
    icon: '📊',
    path: '/tools/text-stats'
  }
]

function Home() {
  return (
    <div className="home">
      <div className="home-header">
        <h2>欢迎使用工具集合</h2>
        <p>选择一个工具开始使用</p>
      </div>
      <div className="tools-grid">
        {tools.map((tool) => (
          <Link key={tool.id} to={tool.path} className="tool-card">
            <div className="tool-icon">{tool.icon}</div>
            <h3>{tool.name}</h3>
            <p>{tool.description}</p>
            <div className="tool-arrow">→</div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home

