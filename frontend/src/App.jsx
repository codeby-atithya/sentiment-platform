import { useState } from 'react'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Analyze from './pages/Analyze'
import Bulk from './pages/Bulk'
import Social from './pages/Social'
import History from './pages/History'
import './App.css'

const navItems = [
  { path: '/', icon: 'ti-layout-dashboard', label: 'Dashboard' },
  { path: '/analyze', icon: 'ti-message-circle', label: 'Analyze Text' },
  { path: '/bulk', icon: 'ti-file-upload', label: 'Bulk CSV' },
  { path: '/social', icon: 'ti-brand-twitter', label: 'Social Feed' },
  { path: '/history', icon: 'ti-history', label: 'History' },
]

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <aside className="sidebar">
          <div className="logo">
            <i className="ti ti-brain" />
            SentiAI
          </div>
          <nav>
            {navItems.map(item => (
              <NavLink key={item.path} to={item.path} end={item.path==='/'} className={({isActive})=>'nav-item'+(isActive?' active':'')}>
                <i className={`ti ${item.icon}`} />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/analyze" element={<Analyze />} />
            <Route path="/bulk" element={<Bulk />} />
            <Route path="/social" element={<Social />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
