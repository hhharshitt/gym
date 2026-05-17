import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, X } from 'lucide-react'

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!dismissed) setVisible(true)
    }, 4000)
    return () => clearTimeout(timer)
  }, [dismissed])

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 300 && !dismissed) setVisible(true)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [dismissed])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 80 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, #ff2d2d, #ff6b1a)',
            boxShadow: '0 8px 32px rgba(255,45,45,0.4)',
          }}
        >
          <Zap size={18} className="text-white" />
          <NavLink to="/membership" className="text-white font-bold text-sm tracking-wide">
            Start Free Trial
          </NavLink>
          <button
            onClick={() => { setVisible(false); setDismissed(true) }}
            className="ml-1 text-white/70 hover:text-white transition-colors"
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
