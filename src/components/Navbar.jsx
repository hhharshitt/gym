import { useState, useEffect, useContext } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap, Sun, Moon } from 'lucide-react'
import { ThemeContext } from '../App'

import { useAdmin } from '../context/AdminContext'

const links = [
  { path: '/', label: 'Home' },
  { path: '/membership', label: 'Membership' },
  { path: '/trainers', label: 'Trainers' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { isDark, setIsDark } = useContext(ThemeContext)
  const { isAdmin } = useAdmin()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [location])

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed left-0 right-0 z-50 transition-all duration-500"
        style={{
          top: isAdmin ? '48px' : '0px',
          background: scrolled
            ? 'rgba(10,10,10,0.95)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
          boxShadow: scrolled ? '0 4px 40px rgba(0,0,0,0.5)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-18" style={{ height: '72px' }}>
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center relative" style={{ background: 'linear-gradient(135deg, #ff2d2d, #ff6b1a)' }}>
              <Zap size={18} className="text-white" />
              <div className="absolute inset-0 rounded-lg animate-pulse-glow opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div>
              <span className="section-title text-white text-xl tracking-wider">IRON PULSE</span>
              <span className="block text-[10px] tracking-[0.3em] text-gray-500 uppercase -mt-1">FITNESS</span>
            </div>
          </NavLink>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <NavLink
                key={l.path}
                to={l.path}
                end={l.path === '/'}
                className={({ isActive }) =>
                  `nav-link text-sm font-medium transition-colors duration-200 pb-0.5 ${
                    isActive ? 'text-white active' : 'text-gray-400 hover:text-white'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setIsDark(!isDark)}
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <NavLink
              to="/membership"
              className="btn-primary px-5 py-2.5 rounded-lg text-sm font-semibold tracking-wide"
            >
              Join Now
            </NavLink>
          </div>

          {/* Mobile menu btn */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={() => setIsDark(!isDark)}
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-gray-400"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-40 flex flex-col"
            style={{ background: 'rgba(10,10,10,0.98)', paddingTop: '90px' }}
          >
            <div className="flex flex-col px-8 gap-2">
              {links.map((l, i) => (
                <motion.div
                  key={l.path}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.1 }}
                >
                  <NavLink
                    to={l.path}
                    end={l.path === '/'}
                    className={({ isActive }) =>
                      `block py-4 text-2xl font-semibold border-b transition-colors ${
                        isActive ? 'text-red-500' : 'text-gray-300 hover:text-white'
                      }`
                    }
                    style={{ borderColor: 'rgba(255,255,255,0.06)', fontFamily: 'Rajdhani, sans-serif' }}
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-6"
              >
                <NavLink
                  to="/membership"
                  className="btn-primary block w-full text-center py-4 rounded-xl text-lg font-bold"
                >
                  Join Now — Free Trial
                </NavLink>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
