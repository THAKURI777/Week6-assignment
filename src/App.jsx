import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/nav.jsx'
import Home from './pages/home.jsx'
import About from './pages/about.jsx'
import Contact from './pages/contact.jsx'

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('skyline-theme') || 'light')

  useEffect(() => {
    localStorage.setItem('skyline-theme', theme)
  }, [theme])

  return <BrowserRouter>
    <div className="app-shell" data-theme={theme}>
      <Navbar theme={theme} onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <footer className="site-footer"><span>skyline<span className="brand-dot">.</span></span><span>Made for curious skies <b>✳</b></span><span>© 2026 Skyline Weather</span></footer>
    </div>
  </BrowserRouter>
}
