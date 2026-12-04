import { NavLink } from 'react-router-dom'

export default function Navbar({ theme, onToggleTheme }) {
  return <header className="site-header">
    <NavLink className="brand" to="/" aria-label="Skyline home"><span className="brand-mark">☼</span> skyline<span className="brand-dot">.</span></NavLink>
    <nav className="main-nav" aria-label="Main navigation"><NavLink to="/" end>Weather</NavLink><NavLink to="/about">About</NavLink><NavLink to="/contact">Contact</NavLink></nav>
    <div className="header-actions">
      <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} aria-pressed={theme === 'dark'}>
        <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span> {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </button>
      <span className="live-pill"><span /> Live weather</span>
    </div>
  </header>
}
