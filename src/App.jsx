import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Work from './pages/Work'
import ProjectDetails from './pages/ProjectDetails'
import Contact from './pages/Contact'
import BackToTop from './components/BackToTop'

function ScrollManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

export default function App() {
  return <><ScrollManager /><Navbar /><main><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/services" element={<Services />} />
    <Route path="/work" element={<Work />} />
    <Route path="/work/:slug" element={<ProjectDetails />} />
    <Route path="/contact" element={<Contact />} />
  </Routes></main><Footer /><BackToTop /></>
}
