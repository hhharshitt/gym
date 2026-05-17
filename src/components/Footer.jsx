import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Globe, Rss, Share2, Link2, Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import { useState } from 'react'

const footerLinks = {
  'Quick Links': [
    { label: 'Home', path: '/' },
    { label: 'Membership Plans', path: '/membership' },
    { label: 'Personal Trainers', path: '/trainers' },
    { label: 'Photo Gallery', path: '/gallery' },
    { label: 'Contact Us', path: '/contact' },
  ],
  'Programs': [
    { label: 'Strength Training', path: '/' },
    { label: 'HIIT Cardio', path: '/' },
    { label: 'Yoga & Flexibility', path: '/' },
    { label: 'Body Transformation', path: '/' },
    { label: 'Combat Sports', path: '/' },
  ],
}

const socials = [
  { Icon: Globe, href: '#', label: 'Instagram' },
  { Icon: Share2, href: '#', label: 'Twitter' },
  { Icon: Rss, href: '#', label: 'YouTube' },
  { Icon: Link2, href: '#', label: 'Facebook' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setTimeout(() => setSubscribed(false), 3000)
      setEmail('')
    }
  }

  return (
    <footer className="relative pt-20 pb-8" style={{ background: '#080808', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      {/* Gradient top */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #ff2d2d, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand col */}
          <div>
            <NavLink to="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #ff2d2d, #ff6b1a)' }}>
                <Zap size={18} className="text-white" />
              </div>
              <div>
                <span className="section-title text-white text-xl tracking-wider">IRON PULSE</span>
                <span className="block text-[10px] tracking-[0.3em] text-gray-500 uppercase -mt-1">FITNESS</span>
              </div>
            </NavLink>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Where elite athletes are forged. Premium training facilities, world-class coaches, and a community that pushes you beyond your limits.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-white transition-all hover:scale-110"
                  style={{ transition: 'all 0.3s' }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-semibold mb-5 text-sm tracking-wider uppercase">{title}</h3>
              <ul className="space-y-3">
                {links.map(l => (
                  <li key={l.label}>
                    <NavLink
                      to={l.path}
                      className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-1 group"
                    >
                      <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500" />
                      {l.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm tracking-wider uppercase">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">Get fitness tips, exclusive offers, and workout plans straight to your inbox.</p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl text-sm"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                required
              />
              <button type="submit" className="w-full btn-primary py-3 rounded-xl text-sm font-semibold">
                {subscribed ? '✓ Subscribed!' : 'Subscribe Free'}
              </button>
            </form>
            <div className="mt-5 space-y-2">
              <a href="mailto:info@ironpulse.com" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <Mail size={14} className="text-red-500" /> info@ironpulse.com
              </a>
              <a href="tel:+11234567890" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <Phone size={14} className="text-red-500" /> +1 (123) 456-7890
              </a>
              <span className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin size={14} className="text-red-500" /> 42 Fitness Ave, New York, NY
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <p className="text-gray-500 text-sm">© 2026 Iron Pulse Fitness. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Cookie Policy</a>
            {/* Hidden admin entry — invisible until hovered */}
            <NavLink
              to="/admin"
              title="Admin"
              className="text-sm transition-all duration-300 flex items-center gap-1"
              style={{ opacity: 0, color: 'rgba(255,45,45,0.7)', fontSize: '11px' }}
              onMouseEnter={e => e.currentTarget.style.opacity = '1'}
              onMouseLeave={e => e.currentTarget.style.opacity = '0'}
            >
              🔐 Admin
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  )
}
