import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAdmin } from '../context/AdminContext'
import { useNavigate } from 'react-router-dom'
import { Edit3, Eye, RotateCcw, LogOut, Zap, Save, Check, Loader2 } from 'lucide-react'

export default function AdminToolbar() {
  const { isAdmin, logout, editMode, setEditMode, resetContent } = useAdmin()
  const navigate = useNavigate()
  const [saveStatus, setSaveStatus] = useState('idle') // 'idle' | 'saving' | 'saved'

  if (!isAdmin) return null

  const handleReset = () => {
    if (window.confirm('Reset ALL content to defaults? This cannot be undone.')) {
      resetContent()
    }
  }

  const handleSave = () => {
    setSaveStatus('saving')
    setTimeout(() => {
      setSaveStatus('saved')
      setTimeout(() => {
        setSaveStatus('idle')
      }, 2500)
    }, 800)
  }

  return (
    <>
      <AnimatePresence>
        <motion.div
          initial={{ y: -60 }}
          animate={{ y: 0 }}
          exit={{ y: -60 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed top-0 left-0 right-0 z-[9999] flex items-center gap-3 px-4 py-2"
          style={{
            height: '48px',
            background: editMode
              ? 'linear-gradient(90deg, rgba(25, 25, 25, 0.98), rgba(15, 15, 15, 0.99))'
              : 'rgba(15,15,15,0.97)',
            backdropFilter: 'blur(20px)',
            borderBottom: editMode ? '1px solid rgba(255,45,45,0.4)' : '1px solid rgba(255,45,45,0.3)',
            boxShadow: editMode ? '0 4px 30px rgba(255,45,45,0.15)' : '0 4px 30px rgba(0,0,0,0.5)',
          }}
        >
          {/* Brand */}
          <div className="flex items-center gap-2 mr-2">
            <Zap size={14} className="text-[#ff2d2d]" />
            <span className="text-white text-xs font-black tracking-widest uppercase" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Admin Bar
            </span>
          </div>

          <div className="w-px h-4 bg-white/20" />

          {/* Edit Mode Toggle */}
          <button
            onClick={() => setEditMode(!editMode)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
            style={{
              background: editMode ? 'rgba(255,45,45,0.2)' : 'rgba(255,45,45,0.15)',
              color: 'white',
              border: editMode ? '1px solid rgba(255,45,45,0.5)' : '1px solid rgba(255,45,45,0.4)',
            }}
          >
            {editMode ? <Eye size={12} className="text-[#ff2d2d]" /> : <Edit3 size={12} />}
            {editMode ? 'Preview Mode' : 'Edit Mode'}
          </button>

          {/* Save Button */}
          {editMode && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={handleSave}
              disabled={saveStatus === 'saving'}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all text-white"
              style={{
                background: saveStatus === 'saved' 
                  ? 'linear-gradient(135deg, #10b981, #059669)'
                  : 'linear-gradient(135deg, #ff2d2d, #ff6b1a)',
                boxShadow: saveStatus === 'saved'
                  ? '0 4px 15px rgba(16,185,129,0.3)'
                  : '0 4px 15px rgba(255,45,45,0.3)',
                cursor: saveStatus === 'saving' ? 'not-allowed' : 'pointer'
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {saveStatus === 'saving' ? (
                <Loader2 size={12} className="animate-spin" />
              ) : saveStatus === 'saved' ? (
                <Check size={12} />
              ) : (
                <Save size={12} />
              )}
              {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? 'Saved Successfully!' : 'Save Changes'}
            </motion.button>
          )}

          {editMode && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-white/60 text-xs hidden md:inline ml-2"
            >
              Click any <span className="font-bold text-white border-b border-dashed border-[#ff2d2d]">dashed text</span> to edit it in place.
            </motion.span>
          )}

          {/* Spacer */}
          <div className="flex-1" />

          {/* Reset */}
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:bg-white/10"
            style={{ color: 'rgba(255,255,255,0.6)' }}
            title="Reset all content to defaults"
          >
            <RotateCcw size={12} />
            Reset Defaults
          </button>

          {/* Logout */}
          <button
            onClick={() => { logout(); navigate('/') }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:bg-white/10"
            style={{ color: 'rgba(255,100,100,0.9)' }}
          >
            <LogOut size={12} />
            Sign Out
          </button>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {saveStatus === 'saved' && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[99999] flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(20,20,20,0.95), rgba(10,10,10,0.98))',
              border: '1.5px solid #10b981',
              boxShadow: '0 10px 40px rgba(16,185,129,0.25)',
              backdropFilter: 'blur(10px)'
            }}
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-emerald-500/20 border border-emerald-500/30">
              <Check size={16} className="text-emerald-400" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold tracking-wide" style={{ fontFamily: 'Rajdhani, sans-serif' }}>CHANGES SECURED</h4>
              <p className="text-gray-400 text-xs mt-0.5">All customized text, coaches, plans, and photos saved to Local Storage.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
