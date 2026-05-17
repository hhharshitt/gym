import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Globe, Share2, Rss, ChevronDown, Send, CheckCircle } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import EditableText from '../components/EditableText'
import { useAdmin } from '../context/AdminContext'
import { sanitizeInput, isValidEmail } from '../config/security'

function FAQItem({ item, isOpen, toggle, editMode, onEdit, onDelete }) {
  return (
    <div className="rounded-xl overflow-hidden relative" style={{ border: '1px solid rgba(255,255,255,0.07)', background: '#111' }}>
      <div className="flex items-center justify-between">
        <button onClick={toggle} className="flex-1 flex items-center justify-between px-6 py-5 text-left gap-4">
          <span className="text-white font-semibold text-sm" style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '1rem' }}>{item.q}</span>
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex-shrink-0">
            <ChevronDown size={18} style={{ color: isOpen ? '#ff2d2d' : 'rgba(255,255,255,0.4)' }} />
          </motion.div>
        </button>

        {editMode && (
          <div className="flex gap-2 pr-6 z-20">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onEdit()
              }}
              className="px-2.5 py-1 rounded bg-[#ff2d2d]/10 hover:bg-[#ff2d2d]/20 text-red-500 font-bold text-xs transition-colors"
            >
              Edit
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDelete()
              }}
              className="px-2.5 py-1 rounded bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="px-6 pb-5" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <p className="text-gray-400 text-sm leading-relaxed pt-4">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FaqFormModal({ faq, onClose }) {
  const { addFaq, updateFaq } = useAdmin()
  const [form, setForm] = useState(() => {
    if (faq) {
      return { q: faq.q, a: faq.a }
    }
    return { q: '', a: '' }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (faq) {
      updateFaq(faq.id, form)
    } else {
      addFaq(form)
    }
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
            {faq ? 'EDIT FAQ' : 'ADD NEW FAQ'}
          </h3>
          <button onClick={onClose} className="text-gray-500 hover:text-white text-xl">×</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div>
            <label className="text-gray-400 text-xs mb-1 block font-medium">Question</label>
            <input required placeholder="What is your refund policy?" className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.q} onChange={e => setForm({...form, q: e.target.value})} />
          </div>

          <div>
            <label className="text-gray-400 text-xs mb-1 block font-medium">Answer</label>
            <textarea required rows={4} placeholder="We offer a full refund if you cancel within..." className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none resize-none" value={form.a} onChange={e => setForm({...form, a: e.target.value})} />
          </div>

          <button type="submit" className="w-full btn-primary py-3.5 rounded-xl font-bold text-sm mt-4">
            {faq ? 'Save Changes' : 'Add FAQ'}
          </button>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default function Contact() {
  const { faqs, editMode, deleteFaq, get } = useAdmin()
  const [openFaq, setOpenFaq] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null) // 'sending' | 'success' | 'error'
  const [error, setError] = useState('')
  
  const [editingFaq, setEditingFaq] = useState(null)
  const [isAddOpen, setIsAddOpen] = useState(false)

  const contact = [
    { icon: MapPin, label: 'Our Location', key: 'contact.address', href: 'https://maps.google.com' },
    { icon: Phone, label: 'Call Us', key: 'contact.phone', href: `tel:${get('contact.phone').replace(/[^+\d]/g, '')}` },
    { icon: Mail, label: 'Email Us', key: 'contact.email', href: `mailto:${get('contact.email')}` },
    { icon: Clock, label: 'Office Hours', key: 'contact.hours', href: null },
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate email format
    if (!isValidEmail(form.email)) {
      setError('Please enter a valid, secure email address.')
      setStatus('error')
      setTimeout(() => setStatus(null), 4000)
      return
    }

    setStatus('sending')

    // Sanitize all text fields to prevent basic HTML injection or XSS
    const sanitizedForm = {
      name: sanitizeInput(form.name),
      email: sanitizeInput(form.email),
      subject: sanitizeInput(form.subject),
      message: sanitizeInput(form.message)
    }

    // Process mock secure transmission
    await new Promise(r => setTimeout(r, 1500))
    setStatus('success')
    setTimeout(() => setStatus(null), 4000)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* Header */}
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="section-tag">Get In Touch</span>
            <h1 className="section-title text-white mt-3 mb-4" style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}>
              CONTACT <span className="gradient-text">US</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Ready to start your journey? Have questions? Our team is here 7 days a week to help.
            </p>
          </ScrollReveal>

          {/* Contact cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {contact.map(({ icon: Icon, label, key, href }, i) => (
              <ScrollReveal key={label} delay={i * 0.08}>
                <div className="glass rounded-2xl p-6 card-hover text-center" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(255,45,45,0.15)', border: '1px solid rgba(255,45,45,0.25)' }}>
                    <Icon size={20} style={{ color: '#ff2d2d' }} />
                  </div>
                  <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">{label}</p>
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer" className="text-white text-sm hover:text-red-400 transition-colors">
                      <EditableText contentKey={key} />
                    </a>
                  ) : (
                    <p className="text-white text-sm"><EditableText contentKey={key} /></p>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact Form */}
            <ScrollReveal>
              <div className="rounded-2xl p-8" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)' }}>
                <h2 className="text-white text-2xl font-bold mb-6" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Send a Message</h2>

                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl mb-5"
                      style={{ background: 'rgba(0,200,150,0.12)', border: '1px solid rgba(0,200,150,0.3)' }}
                    >
                      <CheckCircle size={18} style={{ color: '#00c896' }} />
                      <p className="text-sm" style={{ color: '#00c896' }}>Message sent! We'll get back to you within 24 hours.</p>
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl mb-5"
                      style={{ background: 'rgba(255,45,45,0.12)', border: '1px solid rgba(255,45,45,0.3)' }}
                    >
                      <CheckCircle size={18} style={{ color: '#ff2d2d' }} />
                      <p className="text-sm" style={{ color: '#ff2d2d' }}>{error}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-400 text-xs mb-2 block">Full Name</label>
                      <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="John Smith" required className="w-full px-4 py-3 rounded-xl text-sm bg-[#181818] border border-white/5 text-white focus:outline-none focus:border-red-500" />
                    </div>
                    <div>
                      <label className="text-gray-400 text-xs mb-2 block">Email</label>
                      <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="john@email.com" required className="w-full px-4 py-3 rounded-xl text-sm bg-[#181818] border border-white/5 text-white focus:outline-none focus:border-red-500" />
                    </div>
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-2 block">Subject</label>
                    <select value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} required className="w-full px-4 py-3 rounded-xl text-sm bg-[#181818] border border-white/5 text-white focus:outline-none focus:border-red-500">
                      <option value="">Select a topic...</option>
                      <option>Membership Inquiry</option>
                      <option>Personal Training</option>
                      <option>Corporate Wellness</option>
                      <option>Tour Request</option>
                      <option>General Question</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs mb-2 block">Message</label>
                    <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Tell us how we can help..." required rows={5} className="w-full px-4 py-3 rounded-xl text-sm resize-none bg-[#181818] border border-white/5 text-white focus:outline-none focus:border-red-500" />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full btn-primary py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
                  >
                    {status === 'sending' ? (
                      <>
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.7, ease: 'linear' }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                        Sending...
                      </>
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </motion.button>
                </form>
              </div>
            </ScrollReveal>

            {/* Map + Hours */}
            <div className="space-y-6">
              <ScrollReveal direction="left">
                <div className="rounded-2xl overflow-hidden" style={{ height: '320px', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215!2d-73.9855!3d40.7580!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzI4LjgiTiA3M8KwNTknMDcuNyJX!5e0!3m2!1sen!2sus!4v1234567890"
                    width="100%" height="100%" style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                    allowFullScreen loading="lazy"
                    title="Iron Pulse Fitness Location"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal direction="left" delay={0.1}>
                <div className="rounded-2xl p-6" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2" style={{ fontFamily: 'Rajdhani', fontSize: '1.2rem' }}>
                    <Clock size={18} style={{ color: '#ff2d2d' }} /> Gym Hours
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <span className="text-gray-400 text-sm">Monday – Friday</span>
                      <span className="text-white text-sm font-semibold">5:00 AM – 11:00 PM</span>
                    </div>
                    <div className="flex items-center justify-between py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <span className="text-gray-400 text-sm">Saturday</span>
                      <span className="text-white text-sm font-semibold">6:00 AM – 10:00 PM</span>
                    </div>
                    <div className="flex items-center justify-between py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <span className="text-gray-400 text-sm">Sunday</span>
                      <span className="text-white text-sm font-semibold">7:00 AM – 9:00 PM</span>
                    </div>
                    <div className="flex items-center justify-between py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <span className="text-gray-400 text-sm">Holidays</span>
                      <span className="text-white text-sm font-semibold">8:00 AM – 6:00 PM</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs text-green-400">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Elite & Pro members have 24/7 keycard access
                  </div>
                </div>
              </ScrollReveal>

              {/* Social floating */}
              <ScrollReveal direction="left" delay={0.15}>
                <div className="rounded-2xl p-6 flex items-center gap-4" style={{ background: 'linear-gradient(135deg, rgba(255,45,45,0.1), rgba(255,107,26,0.06))', border: '1px solid rgba(255,45,45,0.2)' }}>
                  <span className="text-gray-300 text-sm font-semibold">Follow us:</span>
                  {[
                    { Icon: Globe, href: '#', color: '#e1306c' },
                    { Icon: Share2, href: '#', color: '#1da1f2' },
                    { Icon: Rss, href: '#', color: '#ff0000' },
                  ].map(({ Icon, href, color }) => (
                    <a key={color} href={href} className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ background: `${color}20`, border: `1px solid ${color}40` }}>
                      <Icon size={16} style={{ color }} />
                    </a>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* FAQ */}
      <section className="py-24" style={{ background: '#0d0d0d' }}>
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12 relative">
            <span className="section-tag">FAQ</span>
            <h2 className="section-title text-white mt-3" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
              COMMON <span className="gradient-text">QUESTIONS</span>
            </h2>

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
                  <span className="text-lg">+</span> Add FAQ
                </button>
              </motion.div>
            )}
          </ScrollReveal>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <ScrollReveal key={faq.id || i} delay={i * 0.05}>
                <FAQItem
                  item={faq}
                  isOpen={openFaq === i}
                  toggle={() => setOpenFaq(openFaq === i ? null : i)}
                  editMode={editMode}
                  onEdit={() => setEditingFaq(faq)}
                  onDelete={() => {
                    if (window.confirm('Remove this FAQ item?')) {
                      deleteFaq(faq.id)
                    }
                  }}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {editingFaq && (
          <FaqFormModal
            faq={editingFaq}
            onClose={() => setEditingFaq(null)}
          />
        )}
        {isAddOpen && (
          <FaqFormModal
            onClose={() => setIsAddOpen(false)}
          />
        )}
      </AnimatePresence>
    </main>
  )
}
