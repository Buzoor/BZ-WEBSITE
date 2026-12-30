import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navigation } from '../content/navigation'
import WhatsAppButton from './WhatsAppButton'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="navbar"><Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="BZ Concept home"><img src="/assets/logo/bz-mark-placeholder.svg" alt="BZ Concept placeholder logo" /></Link><button className={`menu-toggle ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation"><span></span><span></span></button><nav className={`nav-links ${open ? 'is-open' : ''}`}><div>{navigation.map(item => <NavLink key={item.path} to={item.path} onClick={() => setOpen(false)}>{item.label}</NavLink>)}</div><WhatsAppButton>Start a conversation</WhatsAppButton></nav></header>
}
