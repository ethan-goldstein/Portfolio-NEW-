import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { nav } from '../content/data'

const link = (item) => (
  <NavLink key={item.path} to={item.path} end={item.path === '/'} className="nav-link">
    {item.label}
  </NavLink>
)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  // on Home the logo plays the opening again
  const again = (e) => { if (pathname === '/') { e.preventDefault(); window.dispatchEvent(new Event('eg:replay')) } }

  return (
    <header className={`navbar ${open ? 'is-open' : ''}`}>
      <nav className="nav-side" aria-label="Main">{nav.slice(0, 3).map(link)}</nav>
      <Link to="/" className="logo" aria-label="Ethan Goldstein, home" onClick={again}>EG</Link>
      <nav className="nav-side right" aria-label="More">{nav.slice(3).map(link)}</nav>
      <button className="nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
        <span /><span />
      </button>
      <nav id="menu" className="menu" aria-label="Menu" hidden={!open}>{nav.map(link)}</nav>
    </header>
  )
}
