import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { useAdmin } from '../context/AdminContext'

const categories = ['All', 'Workout', 'Cardio', 'Weightlifting', 'Yoga']

function AddPhotoModal({ onClose }) {
  const { addGalleryImage } = useAdmin()
  const [form, setForm] = useState({
    src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    cat: 'Workout',
    span: 'normal',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    addGalleryImage(form)
    onClose()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        className="w-full max-w-md rounded-2xl p-8"
        style={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-white text-xl font-bold font-display" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            ADD NEW PHOTO
          </h3>
          <button onClick={onClose} className="text-gray-500 hover:text-white text-xl">×</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div>
            <label className="text-gray-400 text-xs mb-1 block font-medium">Image URL</label>
            <input required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.src} onChange={e => setForm({...form, src: e.target.value})} />
          </div>

          <div>
            <label className="text-gray-400 text-xs mb-1 block font-medium">Category</label>
            <select required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.cat} onChange={e => setForm({...form, cat: e.target.value})}>
              <option value="Workout">Workout</option>
              <option value="Cardio">Cardio</option>
              <option value="Weightlifting">Weightlifting</option>
              <option value="Yoga">Yoga</option>
            </select>
          </div>

          <div>
            <label className="text-gray-400 text-xs mb-1 block font-medium">Grid Span Style</label>
            <select required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.span} onChange={e => setForm({...form, span: e.target.value})}>
              <option value="normal">Normal (Landscape/Square)</option>
              <option value="tall">Tall (Portrait/Vertical)</option>
            </select>
          </div>

          <button type="submit" className="w-full btn-primary py-3.5 rounded-xl font-bold text-sm mt-4">
            Add Photo
          </button>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default function Gallery() {
  const { gallery, editMode, deleteGalleryImage } = useAdmin()
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxImg, setLightboxImg] = useState(null)
  const [isAddOpen, setIsAddOpen] = useState(false)

  const filtered = activeCategory === 'All' ? gallery : gallery.filter(i => i.cat === activeCategory)

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* Header */}
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <span className="section-tag">Visual Journey</span>
            <h1 className="section-title text-white mt-3 mb-4" style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}>
              PHOTO <span className="gradient-text">GALLERY</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">A glimpse inside the world of Iron Pulse — where limits are broken and legends are made.</p>
            
            {editMode && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex justify-center"
              >
                <button
                  onClick={() => setIsAddOpen(true)}
                  className="px-6 py-3 rounded-xl font-bold text-sm text-white flex items-center gap-2 bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 shadow-xl border border-white/10 hover:scale-105 transition-all"
                >
                  <span className="text-lg">+</span> Add Photo
                </button>
              </motion.div>
            )}
          </ScrollReveal>

          {/* Filters */}
          <ScrollReveal delay={0.1} className="flex flex-wrap gap-2 justify-center mb-12">
            {categories.map(cat => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${activeCategory === cat ? 'btn-primary text-white' : 'text-gray-400 hover:text-white'}`}
                style={activeCategory !== cat ? { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' } : {}}
              >
                {cat}
              </motion.button>
            ))}
          </ScrollReveal>

          {/* Masonry Grid */}
          <motion.div layout className="masonry-grid">
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="masonry-item relative group cursor-pointer rounded-2xl overflow-hidden animate-fade-in"
                  onClick={() => setLightboxImg(img)}
                  style={{ background: '#111' }}
                >
                  {/* Delete Overlay */}
                  {editMode && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        if (window.confirm('Remove this photo from the gallery?')) {
                          deleteGalleryImage(img.id)
                        }
                      }}
                      className="absolute top-3 right-3 z-20 p-2 rounded-lg text-white transition-all hover:scale-110 bg-red-600 border border-white/20 shadow-lg"
                    >
                      <X size={14} />
                    </button>
                  )}

                  <img
                    src={img.src}
                    alt={img.cat}
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                    style={{ display: 'block', minHeight: img.span === 'tall' ? '380px' : '240px', objectFit: 'cover' }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100 flex items-center justify-center" style={{ background: 'rgba(10,10,10,0.6)' }}>
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,45,45,0.9)' }}>
                      <ZoomIn size={20} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: 'rgba(255,45,45,0.8)', color: 'white' }}>{img.cat}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(20px)' }}
            onClick={(e) => e.target === e.currentTarget && setLightboxImg(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="relative max-w-4xl w-full"
            >
              <img src={lightboxImg.src.replace('w=800', 'w=1600')} alt={lightboxImg.cat} className="w-full rounded-2xl" style={{ maxHeight: '85vh', objectFit: 'contain' }} />
              <button
                onClick={() => setLightboxImg(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-white"
                style={{ background: 'rgba(255,45,45,0.9)' }}
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-4 left-4">
                <span className="text-xs px-3 py-1.5 rounded-full font-semibold text-white" style={{ background: 'rgba(255,45,45,0.8)' }}>{lightboxImg.cat}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAddOpen && <AddPhotoModal onClose={() => setIsAddOpen(false)} />}
      </AnimatePresence>
    </main>
  )
}
