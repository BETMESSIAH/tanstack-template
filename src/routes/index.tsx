import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

function Home() {
  const [activeTab, setActiveTab] = useState<'register' | 'login'>('register')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Registration logic placeholder
    alert('Registration submitted!')
  }

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Login logic placeholder
    alert('Login submitted!')
  }

  return (
    <div className="home-container">
      <div className="home-card">
        {/* Ghost Icon */}
        <div className="ghost-icon">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 5C23.4 5 10 18.4 10 35v30c0 2 1.5 3.5 3.2 2.8l6.8-3.3c1.5-.7 3.2.3 3.2 2v5.5c0 2 1.5 3.5 3.2 2.8l6.8-3.3c1.5-.7 3.2.3 3.2 2V77c0 2 2 3 3.6 1.8l0 0c0 0 0 0 0 0L40 76l3.6 2.8c1.6 1.2 3.6.2 3.6-1.8v-3.5c0-1.7 1.7-2.7 3.2-2l6.8 3.3c1.7.7 3.2-.8 3.2-2.8v-5.5c0-1.7 1.7-2.7 3.2-2l6.8 3.3c1.7.7 3.2-.8 3.2-2.8V35C70 18.4 56.6 5 40 5z" fill="#9b59b6"/>
            <circle cx="30" cy="35" r="5" fill="white"/>
            <circle cx="50" cy="35" r="5" fill="white"/>
            <circle cx="31" cy="36" r="2.5" fill="#1a1a2e"/>
            <circle cx="51" cy="36" r="2.5" fill="#1a1a2e"/>
          </svg>
        </div>

        {/* Title */}
        <h1 className="site-title">
          <span role="img" aria-label="ghost">👻</span> BET MESSIAH
        </h1>
        <p className="site-subtitle">Welcome back or join 👋</p>

        {/* Tab Buttons */}
        <div className="tab-buttons">
          <button
            className={`tab-btn ${activeTab === 'register' ? 'tab-active' : 'tab-inactive'}`}
            onClick={() => setActiveTab('register')}
          >
            Register
          </button>
          <button
            className={`tab-btn ${activeTab === 'login' ? 'tab-active' : 'tab-inactive'}`}
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
        </div>

        {/* Register View */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="auth-form">
            {/* Info Banner */}
            <div className="info-banner">
              <span className="info-icon">✅</span>
              <span>First time? Pay 20gh once.<br/>Name/email/phone unique.</span>
            </div>

            <input
              type="text"
              placeholder="full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="form-input"
              required
            />
            <input
              type="email"
              placeholder="email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              required
            />
            <input
              type="tel"
              placeholder="phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="form-input"
              required
            />

            <button type="submit" className="submit-btn">
              <span className="btn-icon">💳</span> pay 20gh &amp; register
            </button>
          </form>
        )}

        {/* Login View */}
        {activeTab === 'login' && (
          <form onSubmit={handleLoginSubmit} className="auth-form">
            <input
              type="email"
              placeholder="email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              required
            />
            <input
              type="password"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              required
            />

            <button type="submit" className="submit-btn">
              Login
            </button>
          </form>
        )}

        {/* Secure Access Badge */}
        <div className="secure-badge">
          <span className="shield-icon">🛡️</span> secure access
        </div>

        {/* Divider */}
        <hr className="footer-divider" />

        {/* Footer */}
        <div className="footer-info">
          <span>📍 Riyadh, Saudi Arabia · Owner: Ashraf Hakim · ✉️</span>
          <br />
          <a href="mailto:richpalace2020@gmail.com" className="footer-email">
            richpalace2020@gmail.com
          </a>
        </div>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: Home,
})
