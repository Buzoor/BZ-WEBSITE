import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navigation } from '../content/navigation'
import WhatsAppButton from './WhatsAppButton'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 40)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <header className={`navbar ${compact ? 'is-compact' : ''}`}><Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="BZ Concept home"><img src="/assets/logo/bz-logo.png" alt="BZ Concept logo" /></Link><button className={`menu-toggle ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation"><span></span><span></span></button><nav className={`nav-links ${open ? 'is-open' : ''}`}><div>{navigation.map(item => <NavLink key={item.path} to={item.path} onClick={() => setOpen(false)}>{item.label}</NavLink>)}</div><WhatsAppButton>Start a conversation</WhatsAppButton></nav></header>
}
