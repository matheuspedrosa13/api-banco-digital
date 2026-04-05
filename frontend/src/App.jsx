import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Contas from './pages/Contas'
import Operacoes from './pages/Operacoes'
import Extrato from './pages/Extrato'
import { useState } from 'react'
import './index.css'

const NAV = [
  { to: '/', label: 'Dashboard', icon: '⚡' },
  { to: '/contas', label: 'Contas', icon: '💳' },
  { to: '/operacoes', label: 'Operações', icon: '↕️' },
  { to: '/extrato', label: 'Extrato', icon: '📋' },
]

function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">🏦</div>
          <div>
            <span className="logo-name">NeoBank</span>
            <small>Digital · Portfolio</small>
          </div>
        </div>
        <nav className="nav-section">
          <div className="nav-label">Menu</div>
          {NAV.map(n => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              onClick={onClose}
            >
              <span className="ico">{n.icon}</span> {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <span className="status-dot" /> API em :8080
        </div>
      </aside>
    </>
  )
}

function Layout({ title, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return (
    <div className="app-layout">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-btn" onClick={() => setSidebarOpen(true)}>☰</button>
            <h1>{title}</h1>
          </div>
          <div className="topbar-right">
            <span className="topbar-badge">NeoBank</span>
            <span className="status-dot" />
          </div>
        </header>
        <div className="content">{children}</div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout title="Dashboard"><Dashboard /></Layout>} />
        <Route path="/contas" element={<Layout title="Contas"><Contas /></Layout>} />
        <Route path="/operacoes" element={<Layout title="Operações"><Operacoes /></Layout>} />
        <Route path="/extrato" element={<Layout title="Extrato"><Extrato /></Layout>} />
      </Routes>
    </BrowserRouter>
  )
}
