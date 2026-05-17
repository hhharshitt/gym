import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Calendar, Award, ChevronRight } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { useAdmin } from '../context/AdminContext'

const allSpecs = ['All', 'Strength', 'HIIT', 'Combat Sports', 'Yoga', 'Nutrition', 'Performance']

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1,2,3,4,5].map(s => (
        <Star key={s} size={13} className={s <= Math.round(rating) ? 'fill-current' : ''} style={{ color: s <= Math.round(rating) ? '#ff6b1a' : 'rgba(255,255,255,0.2)' }} />
      ))}
    </div>
  )
}

function TrainerCard({ trainer, onBook, onEdit }) {
  const { editMode, deleteTrainer } = useAdmin()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="relative rounded-2xl overflow-hidden glass card-hover group"
      style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)' }}
      whileHover={{ y: -8 }}
    >
      {/* Admin Actions Overlay */}
      {editMode && (
        <div className="absolute top-4 right-4 z-20 flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onEdit(trainer)
            }}
            className="px-3 py-1.5 rounded-lg text-white font-bold text-xs flex items-center gap-1 transition-all hover:scale-105 bg-gradient-to-r from-orange-500 to-amber-500 border border-white/20 shadow-lg"
          >
            Edit
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              if (window.confirm(`Are you sure you want to remove ${trainer.name}?`)) {
                deleteTrainer(trainer.id)
              }
            }}
            className="px-3 py-1.5 rounded-lg text-white font-bold text-xs flex items-center gap-1 transition-all hover:scale-105 bg-red-600 border border-white/20 shadow-lg"
          >
            Delete
          </button>
        </div>
      )}

      <div className="relative h-72 overflow-hidden">
        <img src={trainer.img} alt={trainer.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0.2) 60%, transparent 100%)' }} />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex flex-wrap gap-1.5">
            {trainer.specs.slice(0,2).map(s => (
              <span key={s} className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: 'rgba(255,45,45,0.2)', color: '#ff6b1a', border: '1px solid rgba(255,107,26,0.3)' }}>{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-white font-bold text-lg" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{trainer.name}</h3>
            <p className="text-red-500 text-sm font-medium">{trainer.role}</p>
          </div>
          <div className="text-right">
            <div className="section-title gradient-text" style={{ fontSize: '1.8rem' }}>${trainer.session}</div>
            <div className="text-gray-500 text-xs">per session</div>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <StarRating rating={trainer.rating} />
          <span className="text-gray-400 text-xs">{trainer.rating} ({trainer.reviews} reviews)</span>
        </div>

        <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">{trainer.bio}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {trainer.certs.map(c => (
            <span key={c} className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.08)' }}>
              {c}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
          <div className="flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
            <Calendar size={12} className="text-red-500" /> {trainer.availability}
          </div>
          <div className="flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
            <Award size={12} className="text-red-500" /> {trainer.clients} active clients
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onBook(trainer)}
            className="btn-primary py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-1"
          >
            Book Session <ChevronRight size={14} />
          </button>
          <div className="text-center py-3 rounded-xl text-sm" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="text-white font-bold">${trainer.monthly}<span className="text-gray-500 text-xs font-normal">/mo</span></div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function BookingModal({ trainer, onClose }) {
  const [form, setForm] = useState({ date: '', time: '', name: '', email: '' })
  const [done, setDone] = useState(false)

  const times = ['6:00 AM', '8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM']

  const handleSubmit = (e) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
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
        {done ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl" style={{ background: 'rgba(0,200,150,0.15)', border: '2px solid #00c896' }}>✓</div>
            <h3 className="text-white text-xl font-bold mb-2">Session Booked!</h3>
            <p className="text-gray-400 text-sm">You'll receive a confirmation email shortly from {trainer.name}.</p>
            <button onClick={onClose} className="mt-6 btn-primary px-8 py-3 rounded-xl text-sm font-bold">Done</button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <img src={trainer.img} alt={trainer.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h3 className="text-white font-bold">{trainer.name}</h3>
                <p className="text-red-500 text-sm">${trainer.session}/session</p>
              </div>
              <button onClick={onClose} className="ml-auto text-gray-500 hover:text-white text-xl">×</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="text-gray-400 text-xs mb-2 block">Preferred Date</label>
                <input type="date" required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-3 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
              </div>
              <div>
                <label className="text-gray-400 text-xs mb-2 block">Time Slot</label>
                <div className="grid grid-cols-4 gap-2">
                  {times.map(t => (
                    <button key={t} type="button" onClick={() => setForm({...form, time: t})} className={`py-2 rounded-lg text-xs font-medium transition-all ${form.time === t ? 'btn-primary text-white' : 'text-gray-400 hover:text-white'}`} style={form.time !== t ? { background: 'rgba(255,255,255,0.05)' } : {}}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <input placeholder="Your Name" required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-3 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              <input placeholder="Email Address" type="email" required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-3 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              <button type="submit" className="w-full btn-primary py-4 rounded-xl font-bold text-sm">
                Confirm Booking — ${trainer.session}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}

function TrainerFormModal({ trainer, onClose }) {
  const { addTrainer, updateTrainer } = useAdmin()
  const [form, setForm] = useState(() => {
    if (trainer) {
      return {
        name: trainer.name,
        role: trainer.role,
        img: trainer.img,
        specs: trainer.specs.join(', '),
        bio: trainer.bio,
        session: trainer.session,
        monthly: trainer.monthly,
        certs: trainer.certs.join(', '),
        availability: trainer.availability,
        clients: trainer.clients,
        rating: trainer.rating || 5.0,
        reviews: trainer.reviews || 0,
      }
    }
    return {
      name: '',
      role: '',
      img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600&q=80',
      specs: '',
      bio: '',
      session: 75,
      monthly: 550,
      certs: '',
      availability: 'Mon–Fri',
      clients: 0,
      rating: 5.0,
      reviews: 0,
    }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const processed = {
      ...form,
      session: Number(form.session),
      monthly: Number(form.monthly),
      clients: Number(form.clients),
      rating: Number(form.rating),
      reviews: Number(form.reviews),
      specs: form.specs.split(',').map(s => s.trim()).filter(Boolean),
      certs: form.certs.split(',').map(s => s.trim()).filter(Boolean),
    }

    if (trainer) {
      updateTrainer(trainer.id, processed)
    } else {
      addTrainer(processed)
    }
    onClose()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10000] flex items-center justify-center p-4 overflow-y-auto"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        className="w-full max-w-lg rounded-2xl p-8 my-8"
        style={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-white text-xl font-bold font-display" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            {trainer ? 'EDIT COACH' : 'ADD NEW COACH'}
          </h3>
          <button onClick={onClose} className="text-gray-500 hover:text-white text-xl">×</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400 text-xs mb-1 block font-medium">Name</label>
              <input required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1 block font-medium">Role / Title</label>
              <input required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.role} onChange={e => setForm({...form, role: e.target.value})} />
            </div>
          </div>

          <div>
            <label className="text-gray-400 text-xs mb-1 block font-medium">Photo URL</label>
            <input required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.img} onChange={e => setForm({...form, img: e.target.value})} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400 text-xs mb-1 block font-medium">Session Price ($)</label>
              <input type="number" required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.session} onChange={e => setForm({...form, session: e.target.value})} />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1 block font-medium">Monthly Price ($)</label>
              <input type="number" required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.monthly} onChange={e => setForm({...form, monthly: e.target.value})} />
            </div>
          </div>

          <div>
            <label className="text-gray-400 text-xs mb-1 block font-medium">Specialties (comma-separated)</label>
            <input placeholder="Powerlifting, HIIT, Combat Sports" className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.specs} onChange={e => setForm({...form, specs: e.target.value})} />
          </div>

          <div>
            <label className="text-gray-400 text-xs mb-1 block font-medium">Bio</label>
            <textarea rows={3} required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none resize-none" value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} />
          </div>

          <div>
            <label className="text-gray-400 text-xs mb-1 block font-medium">Certifications (comma-separated)</label>
            <input placeholder="NSCA-CSCS, NASM-CPT" className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.certs} onChange={e => setForm({...form, certs: e.target.value})} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400 text-xs mb-1 block font-medium">Availability</label>
              <input placeholder="Mon–Sat" required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.availability} onChange={e => setForm({...form, availability: e.target.value})} />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1 block font-medium">Active Clients</label>
              <input type="number" required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.clients} onChange={e => setForm({...form, clients: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400 text-xs mb-1 block font-medium">Initial Rating</label>
              <input type="number" step="0.1" max="5" min="1" required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.rating} onChange={e => setForm({...form, rating: e.target.value})} />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1 block font-medium">Initial Reviews</label>
              <input type="number" required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.reviews} onChange={e => setForm({...form, reviews: e.target.value})} />
            </div>
          </div>

          <button type="submit" className="w-full btn-primary py-3.5 rounded-xl font-bold text-sm mt-4">
            {trainer ? 'Save Changes' : 'Add Coach'}
          </button>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default function Trainers() {
  const { trainers, editMode } = useAdmin()
  const [activeSpec, setActiveSpec] = useState('All')
  const [bookingTrainer, setBookingTrainer] = useState(null)
  const [editingTrainer, setEditingTrainer] = useState(null)
  const [isAddOpen, setIsAddOpen] = useState(false)

  // Filter logic
  const filteredTrainers = trainers.filter(t => {
    if (activeSpec === 'All') return true
    // Matches if specialty or certifications contain key term
    return t.specs.some(spec => spec.toLowerCase().includes(activeSpec.toLowerCase())) ||
           t.role.toLowerCase().includes(activeSpec.toLowerCase())
  })

  return (
    <main style={{ paddingTop: '72px' }}>
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <span className="section-tag">Expert Coaches</span>
            <h1 className="section-title text-white mt-3 mb-4" style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}>
              MEET THE <span className="gradient-text">LEGENDS</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">Every trainer at Iron Pulse is a certified elite professional who has lived the journey themselves.</p>
            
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
                  <span className="text-lg">+</span> Add Trainer
                </button>
              </motion.div>
            )}
          </ScrollReveal>

          {/* Filter */}
          <ScrollReveal delay={0.1} className="flex flex-wrap gap-2 justify-center mb-12">
            {allSpecs.map(s => (
              <button
                key={s}
                onClick={() => setActiveSpec(s)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeSpec === s ? 'btn-primary text-white' : 'text-gray-400 hover:text-white'}`}
                style={activeSpec !== s ? { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' } : {}}
              >
                {s}
              </button>
            ))}
          </ScrollReveal>

          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredTrainers.map(t => (
                <TrainerCard key={t.id} trainer={t} onBook={setBookingTrainer} onEdit={setEditingTrainer} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {bookingTrainer && <BookingModal trainer={bookingTrainer} onClose={() => setBookingTrainer(null)} />}
        {editingTrainer && <TrainerFormModal trainer={editingTrainer} onClose={() => setEditingTrainer(null)} />}
        {isAddOpen && <TrainerFormModal onClose={() => setIsAddOpen(false)} />}
      </AnimatePresence>
    </main>
  )
}
