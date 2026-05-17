import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAdmin } from '../context/AdminContext'
import { useNavigate } from 'react-router-dom'
import { Zap, Eye, EyeOff } from 'lucide-react'

export default function AdminLogin() {
  const { login } = useAdmin()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const ok = login(password)
    setLoading(false)
    if (ok) {
      navigate('/')
    } else {
      setError('Incorrect password. Contact your administrator.')
      setPassword('')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#0a0a0a' }}>
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at 50% 40%, rgba(255,45,45,0.08) 0%, transparent 60%)'
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #ff2d2d, #ff6b1a)' }}>
              <Zap size={20} className="text-white" />
            </div>
            <div>
              <div className="text-white font-black text-xl" style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.05em' }}>IRON PULSE</div>
              <div className="text-gray-500 text-xs tracking-widest uppercase">Admin Portal</div>
            </div>
          </div>
          <h1 className="text-white font-bold text-2xl" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Content Manager</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to edit website content</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl p-8" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.08)' }}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-gray-400 text-xs font-semibold tracking-wider uppercase block mb-2">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError('') }}
                  placeholder="Enter admin password"
                  required
                  autoFocus
                  className="w-full px-4 py-3.5 pr-12 rounded-xl text-sm text-white"
                  style={{
                    background: '#1a1a1a',
                    border: error ? '1px solid rgba(255,45,45,0.6)' : '1px solid rgba(255,255,255,0.1)',
                    outline: 'none',
                  }}
                  onFocus={e => e.target.style.border = '1px solid rgba(255,45,45,0.5)'}
                  onBlur={e => e.target.style.border = error ? '1px solid rgba(255,45,45,0.6)' : '1px solid rgba(255,255,255,0.1)'}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-xs mt-2"
                >
                  {error}
                </motion.p>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={loading || !password}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              style={{ background: 'linear-gradient(135deg, #ff2d2d, #ff6b1a)' }}
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : 'Sign In as Admin'}
            </motion.button>
          </form>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          Only authorized gym staff can access this portal.
        </p>
      </motion.div>
    </div>
  )
}
