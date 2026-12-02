import { useState } from 'react'

const links = [
  { label: 'GitHub', href: 'https://github.com/' },
  { label: '写邮件', href: 'mailto:admin@example.com' },
  { label: 'B 站', href: 'https://www.bilibili.com/' },
]

const tags = ['Windows Terminal', 'PowerShell', 'Python', 'Node.js', 'React', '思政课 PPT']

function App() {
  const [liked, setLiked] = useState(0)

  return (
    <main className="page">
      <section className="card">
        <div className="row">
          <div className="avatar">任</div>
          <div>
            <h1>任新如</h1>
            <p className="muted">学生 · 正在学前端和终端工具</p>
          </div>
        </div>

        <p className="intro">
          这是一页我自己写的自我介绍，不是脚手架的默认页。上周我在 Windows Terminal
          里配好了字体、提示符和自检脚本，这周开始把页面推到公网上。
        </p>

        <h2>我正在做</h2>
        <ul className="list">
          <li>把一个 React 项目从本地跑到公网：dev → build → deploy</li>
          <li>复习长征精神，整理成一份十页的思政课汇报</li>
          <li>练习命令行：Git、npm、PowerShell 的日常操作</li>
        </ul>

        <h2>技能标签</h2>
        <div className="tags">
          {tags.map((t) => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </div>

        <h2>找到我</h2>
        <div className="links">
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
              {l.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>

        <button className="like" onClick={() => setLiked(liked + 1)}>
          点个赞 {liked > 0 ? `· ${liked}` : ''}
        </button>

        <footer className="muted small">
          第七周作业 · 用 Vite + React 搭建 · 2026
        </footer>
      </section>
    </main>
  )
}

export default App
