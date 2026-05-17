import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { ArrowRight, Play, ChevronDown, Star, Users, Trophy, Clock, Dumbbell, Heart, Flame, Target, Zap, Shield } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import AnimatedCounter from '../components/AnimatedCounter'
import BMICalc from '../components/BMICalc'
import EditableText from '../components/EditableText'
import { useAdmin } from '../context/AdminContext'

const programIcons = [Dumbbell, Flame, Heart, Target, Shield, Zap]
const programKeys = ['program.0', 'program.1', 'program.2', 'program.3', 'program.4', 'program.5']
const programColors = ['#ff2d2d', '#ff6b1a', '#ff2d2d', '#ff6b1a', '#ff2d2d', '#ff6b1a']
const programTags = ['Popular', 'Trending', null, 'Best Value', null, null]

const whyUsIcons = [Trophy, Users, Clock, Shield]

const testimonials = [
  { name: 'Marcus Chen', role: 'Lost 32 lbs in 10 weeks', text: "Iron Pulse completely transformed my body and mindset. The trainers here are on another level — they don't just count reps, they push you to discover what you're truly capable of.", rating: 5, avatar: 'MC' },
  { name: 'Priya Sharma', role: 'Marathon Runner', text: 'The facilities are world-class and the community is incredibly supportive. I went from never running to completing my first marathon in just 6 months.', rating: 5, avatar: 'PS' },
  { name: 'James Okafor', role: 'Competitive Bodybuilder', text: "Best gym investment I've ever made. The coaches have a deep understanding of progressive overload and nutrition that set this place apart from every other gym.", rating: 5, avatar: 'JO' },
]

const gymImages = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
  'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80',
  'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80',
]

const trainerPreviews = [
  { name: 'Ryan Torres', role: 'Head Strength Coach', spec: 'Powerlifting · Olympic Lifting', img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80' },
  { name: 'Aisha Williams', role: 'HIIT Specialist', spec: 'Cardio · Fat Loss · Nutrition', img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80' },
  { name: 'Kai Nakamura', role: 'Combat Sports Coach', spec: 'MMA · Boxing · Conditioning', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80' },
]

export default function Home() {
  const heroRef = useRef(null)
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 600], [0, 200])
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const { get } = useAdmin()

  return (
    <main>
      {/* HERO */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden" style={{ paddingTop: '72px' }}>
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
            alt="Iron Pulse Gym"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.25)' }}
          />
        </motion.div>
        <div className="absolute inset-0 z-[1]" style={{ background: 'linear-gradient(135deg, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.5) 50%, rgba(10,10,10,0.85) 100%)' }} />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full z-[1]" style={{ background: 'radial-gradient(circle, rgba(255,45,45,0.15) 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <EditableText contentKey="hero.tag" as="span" className="section-tag" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="section-title text-white mt-4 mb-6"
              style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)' }}
            >
              <EditableText contentKey="hero.title1" />{' '}
              <EditableText contentKey="hero.title2" as="span" className="gradient-text text-glow" />
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
            >
              <EditableText contentKey="hero.subtitle" multiline />
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="flex flex-wrap gap-4">
              <NavLink to="/membership" className="btn-primary px-8 py-4 rounded-xl text-base font-bold flex items-center gap-2">
                Start Free Trial <ArrowRight size={18} />
              </NavLink>
              <button className="btn-outline px-8 py-4 rounded-xl text-base font-semibold flex items-center gap-2">
                <Play size={18} className="text-red-500" /> Watch Tour
              </button>
            </motion.div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="text-gray-500 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <ChevronDown size={20} className="text-red-500" />
          </motion.div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="py-16" style={{ background: 'linear-gradient(135deg, #0f0f0f 0%, #111 100%)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { key: 'stats.members', label: 'Active Members', suffix: '+' },
              { key: 'stats.trainers', label: 'Expert Trainers', suffix: '+' },
              { key: 'stats.years', label: 'Years of Excellence', suffix: '+' },
              { key: 'stats.success', label: 'Success Rate', suffix: '%' },
            ].map((s, i) => (
              <ScrollReveal key={s.key} delay={i * 0.1} className="text-center">
                <div className="counter-value gradient-text">
                  <AnimatedCounter end={parseInt(get(s.key)) || 0} suffix={s.suffix} />
                </div>
                <p className="text-gray-400 text-sm mt-2 tracking-wide">{s.label}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* PROGRAMS */}
      <section className="py-24" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="section-tag">What We Offer</span>
            <h2 className="section-title text-white mt-3" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              ELITE <span className="gradient-text">PROGRAMS</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto">Scientifically designed training programs for every goal, fitness level, and lifestyle.</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programKeys.map((key, i) => {
              const Icon = programIcons[i]
              const color = programColors[i]
              const tag = programTags[i]
              return (
                <ScrollReveal key={key} delay={i * 0.08}>
                  <div className="animated-border glass rounded-2xl p-6 card-hover group h-full" style={{ background: '#111' }}>
                    <div className="flex items-start justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
                        <Icon size={22} style={{ color }} />
                      </div>
                      {tag && (
                        <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: `${color}20`, color, border: `1px solid ${color}30` }}>{tag}</span>
                      )}
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                      <EditableText contentKey={`${key}.title`} />
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      <EditableText contentKey={`${key}.desc`} multiline />
                    </p>
                    <button className="flex items-center gap-1 text-sm font-semibold transition-colors group-hover:gap-2" style={{ color, transition: 'all 0.3s' }}>
                      Learn More <ArrowRight size={14} />
                    </button>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* WHY US */}
      <section className="py-24" style={{ background: '#0d0d0d' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <ScrollReveal>
                <span className="section-tag">Why Iron Pulse</span>
                <h2 className="section-title text-white mt-3 mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
                  <EditableText contentKey="whyus.title" /><br />
                  <EditableText contentKey="whyus.subtitle" as="span" className="gradient-text" />
                </h2>
                <p className="text-gray-400 leading-relaxed mb-10">
                  <EditableText contentKey="whyus.desc" multiline />
                </p>
              </ScrollReveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[0, 1, 2, 3].map((i) => {
                  const Icon = whyUsIcons[i]
                  return (
                    <ScrollReveal key={i} delay={i * 0.1}>
                      <div className="glass rounded-xl p-5 card-hover" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <Icon size={22} className="mb-3" style={{ color: '#ff2d2d' }} />
                        <h3 className="text-white font-semibold mb-1" style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '1.05rem' }}>
                          <EditableText contentKey={`whyus.${i}.title`} />
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          <EditableText contentKey={`whyus.${i}.desc`} multiline />
                        </p>
                      </div>
                    </ScrollReveal>
                  )
                })}
              </div>
            </div>
            <ScrollReveal direction="left">
              <div className="grid grid-cols-2 gap-4">
                {gymImages.map((src, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.03 }}
                    className="rounded-2xl overflow-hidden"
                    style={{ aspectRatio: i % 3 === 0 ? '4/5' : '4/3', height: i % 3 === 0 ? '260px' : '200px' }}
                  >
                    <img src={src} alt="Iron Pulse Fitness" className="w-full h-full object-cover" />
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* BMI CALCULATOR */}
      <BMICalc />

      <div className="section-divider" />

      {/* MEMBERSHIP PREVIEW */}
      <section className="py-24" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="section-tag">Membership</span>
            <h2 className="section-title text-white mt-3" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              CHOOSE YOUR <span className="gradient-text">PLAN</span>
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              { key: 'price.starter', name: 'Starter', features: ['Full gym access', 'Group classes', 'Locker room', 'App access'], popular: false },
              { key: 'price.elite', name: 'Elite', features: ['Everything in Starter', '2 PT sessions/mo', 'Nutrition plan', 'Priority booking', 'Guest passes'], popular: true },
              { key: 'price.pro', name: 'Pro', features: ['Everything in Elite', 'Unlimited PT', 'Custom meal plan', 'Recovery suite', 'VIP locker'], popular: false },
            ].map((plan, i) => (
              <ScrollReveal key={plan.name} delay={i * 0.1}>
                <div
                  className={`rounded-2xl p-7 relative card-hover h-full flex flex-col ${plan.popular ? 'glow-red animate-pulse-glow' : ''}`}
                  style={{
                    background: plan.popular ? 'linear-gradient(135deg, rgba(255,45,45,0.12), rgba(255,107,26,0.08))' : '#111',
                    border: plan.popular ? '1px solid rgba(255,45,45,0.4)' : '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-4 py-1.5 rounded-full text-white" style={{ background: 'linear-gradient(135deg, #ff2d2d, #ff6b1a)' }}>
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Rajdhani' }}>{plan.name}</h3>
                  <div className="flex items-end gap-1 mb-5">
                    <span className="section-title gradient-text" style={{ fontSize: '3rem' }}>
                      $<EditableText contentKey={plan.key} />
                    </span>
                    <span className="text-gray-400 mb-2">/mo</span>
                  </div>
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                        <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-xs" style={{ background: 'rgba(255,45,45,0.2)', color: '#ff2d2d' }}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <NavLink to="/membership" className={`block text-center py-3 rounded-xl font-bold text-sm ${plan.popular ? 'btn-primary' : 'btn-outline'}`}>
                    Get Started
                  </NavLink>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="text-center">
            <NavLink to="/membership" className="text-red-500 hover:text-red-400 font-semibold text-sm flex items-center gap-1 justify-center">
              View full comparison table <ArrowRight size={14} />
            </NavLink>
          </ScrollReveal>
        </div>
      </section>

      <div className="section-divider" />

      {/* TRAINERS PREVIEW */}
      <section className="py-24" style={{ background: '#0d0d0d' }}>
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="section-tag">Our Coaches</span>
            <h2 className="section-title text-white mt-3" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              MEET THE <span className="gradient-text">LEGENDS</span>
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            {trainerPreviews.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.1}>
                <div className="rounded-2xl overflow-hidden glass card-hover group" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="relative h-72 overflow-hidden">
                    <img src={t.img} alt={t.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 50%)' }} />
                  </div>
                  <div className="p-5">
                    <h3 className="text-white font-bold text-lg" style={{ fontFamily: 'Rajdhani' }}>{t.name}</h3>
                    <p className="text-red-500 text-sm font-medium mb-1">{t.role}</p>
                    <p className="text-gray-500 text-xs">{t.spec}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="text-center">
            <NavLink to="/trainers" className="btn-outline px-8 py-3.5 rounded-xl font-bold text-sm inline-flex items-center gap-2">
              View All Trainers <ArrowRight size={14} />
            </NavLink>
          </ScrollReveal>
        </div>
      </section>

      <div className="section-divider" />

      {/* TESTIMONIALS */}
      <section className="py-24" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="section-tag">Success Stories</span>
            <h2 className="section-title text-white mt-3" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              REAL <span className="gradient-text">RESULTS</span>
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.1}>
                <div className="glass rounded-2xl p-6 card-hover h-full flex flex-col" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(t.rating)].map((_, j) => <Star key={j} size={14} className="star-filled fill-current" />)}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-1 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg, #ff2d2d, #ff6b1a)' }}>
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{t.name}</p>
                      <p className="text-red-500 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #ff2d2d 0%, #ff6b1a 100%)' }}>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(255,45,45,0.9), rgba(255,107,26,0.85))' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="section-title text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
              <EditableText contentKey="cta.title" /><br />
              <EditableText contentKey="cta.title2" />
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
              <EditableText contentKey="cta.subtitle" multiline />
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <NavLink to="/membership" className="bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-base inline-flex items-center gap-2 hover:shadow-2xl transition-all hover:-translate-y-1">
                Start Free Today <ArrowRight size={18} />
              </NavLink>
              <NavLink to="/contact" className="border-2 border-white/60 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-white/10 transition-all">
                Book a Tour
              </NavLink>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
