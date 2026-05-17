import { useState, useEffect, createContext } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import BackToTop from './components/BackToTop'
import FloatingCTA from './components/FloatingCTA'
import AdminToolbar from './components/AdminToolbar'
import Home from './pages/Home'
import Membership from './pages/Membership'
import Trainers from './pages/Trainers'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import AdminLogin from './pages/AdminLogin'
import { AdminProvider, useAdmin } from './context/AdminContext'

export const ThemeContext = createContext()

const pageVariants = {
  initial: { opacity: 0, y: 20, scale: 0.99 },
  in: { opacity: 1, y: 0, scale: 1 },
  out: { opacity: 0, y: -20, scale: 1.01 }
}

const pageTransition = {
  type: 'tween',
  ease: [0.25, 0.46, 0.45, 0.94],
  duration: 0.5
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        style={{ minHeight: '100vh' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/trainers" element={<Trainers />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<AdminLogin />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function AppShell({ isDark, setIsDark }) {
  const { isAdmin } = useAdmin()
  return (
    <>
      <AdminToolbar />
      <CustomCursor />
      {/* Push content down when admin bar is visible */}
      <div style={{ paddingTop: isAdmin ? '48px' : '0' }}>
        <Navbar isDark={isDark} setIsDark={setIsDark} />
        <AnimatedRoutes />
        <Footer />
        <BackToTop />
        <FloatingCTA />
      </div>
    </>
  )
}

export default function App() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('light-mode', !isDark)
    document.body.style.backgroundColor = isDark ? '#0a0a0a' : '#f5f5f5'
    document.body.style.color = isDark ? '#ffffff' : '#111111'
  }, [isDark])

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark }}>
      <AdminProvider>
        <BrowserRouter>
          <AppShell isDark={isDark} setIsDark={setIsDark} />
        </BrowserRouter>
      </AdminProvider>
    </ThemeContext.Provider>
  )
}
