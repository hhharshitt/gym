import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { Check, X, ArrowRight, Star, Zap, Dumbbell } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { useAdmin } from '../context/AdminContext'

const periodLabel = { monthly: '/mo', quarterly: '/quarter', yearly: '/year' }

function PlanFormModal({ period, plan, index, onClose }) {
  const { addPlan, updatePlan } = useAdmin()
  const [form, setForm] = useState(() => {
    if (plan) {
      return {
        name: plan.name,
        price: plan.price,
        desc: plan.desc,
        color: plan.color || '#ff2d2d',
        popular: plan.popular || false,
        features: plan.features.join(', '),
        missing: plan.missing.join(', '),
      }
    }
    return {
      name: '',
      price: 99,
      desc: '',
      color: '#ff2d2d',
      popular: false,
      features: '',
      missing: '',
    }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const processed = {
      name: form.name,
      price: Number(form.price),
      desc: form.desc,
      color: form.color,
      popular: form.popular,
      features: form.features.split(',').map(f => f.trim()).filter(Boolean),
      missing: form.missing.split(',').map(f => f.trim()).filter(Boolean),
    }

    if (plan !== undefined && index !== undefined) {
      updatePlan(period, index, processed)
    } else {
      addPlan(period, processed)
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
            {plan ? 'EDIT PLAN' : `ADD ${period.toUpperCase()} PLAN`}
          </h3>
          <button onClick={onClose} className="text-gray-500 hover:text-white text-xl">×</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400 text-xs mb-1 block font-medium">Plan Name</label>
              <input required placeholder="Elite" className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1 block font-medium">Price ($)</label>
              <input type="number" required className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 items-center">
            <div>
              <label className="text-gray-400 text-xs mb-1 block font-medium">Accent Color (Hex)</label>
              <div className="flex gap-2">
                <input type="color" className="w-10 h-10 rounded bg-transparent border-0 cursor-pointer" value={form.color} onChange={e => setForm({...form, color: e.target.value})} />
                <input required className="flex-1 bg-[#1e1e1e] border border-white/10 text-white px-4 py-2 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.color} onChange={e => setForm({...form, color: e.target.value})} />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <input type="checkbox" id="popular" className="w-4 h-4 rounded border-white/10 bg-[#1e1e1e] text-red-600 focus:ring-red-500" checked={form.popular} onChange={e => setForm({...form, popular: e.target.checked})} />
              <label htmlFor="popular" className="text-gray-300 text-sm font-medium cursor-pointer">Most Popular Plan</label>
            </div>
          </div>

          <div>
            <label className="text-gray-400 text-xs mb-1 block font-medium">Plan Subtitle / Description</label>
            <input required placeholder="Our most popular plan" className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none" value={form.desc} onChange={e => setForm({...form, desc: e.target.value})} />
          </div>

          <div>
            <label className="text-gray-400 text-xs mb-1 block font-medium">Features Included (comma-separated)</label>
            <textarea rows={3} placeholder="Full gym access, Personal coaching, Nutrition plan" className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none resize-none" value={form.features} onChange={e => setForm({...form, features: e.target.value})} />
          </div>

          <div>
            <label className="text-gray-400 text-xs mb-1 block font-medium">Features Excluded / Missing (comma-separated)</label>
            <textarea rows={2} placeholder="Recovery suite access, VIP locker room" className="w-full bg-[#1e1e1e] border border-white/10 text-white px-4 py-2.5 rounded-xl text-sm focus:border-red-500 focus:outline-none resize-none" value={form.missing} onChange={e => setForm({...form, missing: e.target.value})} />
          </div>

          <button type="submit" className="w-full btn-primary py-3.5 rounded-xl font-bold text-sm mt-4">
            {plan ? 'Save Changes' : 'Add Plan'}
          </button>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default function Membership() {
  const { plans, editMode, deletePlan } = useAdmin()
  const [period, setPeriod] = useState('monthly')
  const [editingPlan, setEditingPlan] = useState(null) // { plan, index }
  const [isAddOpen, setIsAddOpen] = useState(false)

  const currentPlans = plans[period] || []

  // Extract unique features for dynamic comparison table
  const allCompareFeatures = Array.from(
    new Set(
      currentPlans.flatMap(p => [...(p.features || []), ...(p.missing || [])])
    )
  )

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* Header */}
      <section className="py-20 relative overflow-hidden" style={{ background: '#0a0a0a' }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ background: 'radial-gradient(circle, #ff2d2d, transparent)' }} />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <ScrollReveal>
            <span className="section-tag">Pricing</span>
            <h1 className="section-title text-white mt-3 mb-4" style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}>
              MEMBERSHIP <span className="gradient-text">PLANS</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Transparent pricing. No hidden fees. Cancel anytime. Choose the plan that fits your goals.
            </p>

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
                  <span className="text-lg">+</span> Add Plan ({period})
                </button>
              </motion.div>
            )}
          </ScrollReveal>

          {/* Period toggle */}
          <ScrollReveal delay={0.15} className="flex items-center justify-center gap-2 mt-10">
            <div className="flex p-1.5 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.08)' }}>
              {['monthly', 'quarterly', 'yearly'].map(p => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`relative px-6 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all duration-300 ${period === p ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  {period === p && (
                    <motion.div
                      layoutId="period-pill"
                      className="absolute inset-0 rounded-xl"
                      style={{ background: 'linear-gradient(135deg, #ff2d2d, #ff6b1a)' }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{p}</span>
                  {p === 'yearly' && <span className="relative z-10 ml-2 text-xs font-bold text-green-400">-25%</span>}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Plans */}
      <section className="py-8 pb-24" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={period}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="grid md:grid-cols-3 gap-6"
            >
              {currentPlans.length === 0 ? (
                <div
                  className="col-span-full py-16 px-6 text-center rounded-2xl border border-dashed border-red-500/20"
                  style={{ background: 'rgba(255,255,255,0.01)' }}
                >
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                    className="inline-block"
                  >
                    <Dumbbell className="mx-auto text-[#ff2d2d] opacity-50 mb-4" size={44} />
                  </motion.div>
                  <h3 className="text-white text-lg font-bold tracking-wider" style={{ fontFamily: 'Rajdhani, sans-serif' }}>NO PLANS DEFINED</h3>
                  <p className="text-gray-400 text-sm mt-1 mb-6">There are no pricing cards configured for the {period} period yet.</p>
                  {editMode && (
                    <button
                      onClick={() => setIsAddOpen(true)}
                      className="px-6 py-3 rounded-xl font-bold text-sm text-white inline-flex items-center gap-2 bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 hover:scale-105 transition-all shadow-lg shadow-red-500/20"
                    >
                      <span className="text-lg">+</span> Add Your First Plan ({period})
                    </button>
                  )}
                </div>
              ) : (
                currentPlans.map((plan, i) => (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`relative rounded-2xl p-8 flex flex-col card-hover ${plan.popular ? 'glow-red' : ''}`}
                    style={{
                      background: plan.popular ? 'linear-gradient(135deg, rgba(255,45,45,0.12), rgba(255,107,26,0.07))' : '#111',
                      border: plan.popular ? '1px solid rgba(255,45,45,0.5)' : '1px solid rgba(255,255,255,0.07)',
                    }}
                    whileHover={{ y: -8, boxShadow: `0 20px 60px rgba(0,0,0,0.5)` }}
                  >
                    {/* Admin actions overlay */}
                    {editMode && (
                      <div className="absolute top-4 right-4 z-20 flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setEditingPlan({ plan, index: i })
                          }}
                          className="px-3 py-1.5 rounded-lg text-white font-bold text-xs flex items-center gap-1 transition-all hover:scale-105 bg-gradient-to-r from-orange-500 to-amber-500 border border-white/20 shadow-lg"
                        >
                          Edit
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            if (window.confirm(`Are you sure you want to remove the ${plan.name} plan?`)) {
                              deletePlan(period, i)
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg text-white font-bold text-xs flex items-center gap-1 transition-all hover:scale-105 bg-red-600 border border-white/20 shadow-lg"
                        >
                          Delete
                        </button>
                      </div>
                    )}

                    {plan.popular && (
                      <div className="absolute -top-4 inset-x-0 flex justify-center">
                        <span className="px-5 py-2 rounded-full text-xs font-bold text-white flex items-center gap-1.5" style={{ background: 'linear-gradient(135deg, #ff2d2d, #ff6b1a)', boxShadow: '0 4px 20px rgba(255,45,45,0.4)' }}>
                          <Star size={11} className="fill-white" /> Most Popular
                        </span>
                      </div>
                    )}

                    <div className="mb-6 mt-2">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xl font-bold" style={{ color: plan.color, fontFamily: 'Rajdhani, sans-serif' }}>{plan.name}</span>
                      </div>
                      <p className="text-gray-400 text-sm">{plan.desc}</p>
                    </div>

                    <div className="flex items-end gap-1 mb-8">
                      <span className="section-title" style={{ fontSize: '3.5rem', color: plan.popular ? '#ff2d2d' : 'white' }}>
                        ${plan.price}
                      </span>
                      <span className="text-gray-400 mb-3 text-sm">{periodLabel[period]}</span>
                    </div>

                    <ul className="space-y-3 mb-8 flex-1">
                      {(plan.features || []).map(f => (
                        <li key={f} className="flex items-start gap-3 text-sm text-gray-200">
                          <Check size={15} className="mt-0.5 flex-shrink-0" style={{ color: plan.color }} />
                          {f}
                        </li>
                      ))}
                      {(plan.missing || []).map(f => (
                        <li key={f} className="flex items-start gap-3 text-sm text-gray-500">
                          <X size={15} className="mt-0.5 flex-shrink-0 text-gray-600" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 ${plan.popular ? 'btn-primary' : 'btn-outline'}`}
                    >
                      <Zap size={16} /> Get {plan.name} Plan
                    </motion.button>
                  </motion.div>
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      {/* Dynamic Compare table */}
      {currentPlans.length > 0 && allCompareFeatures.length > 0 && (
        <>
          <div className="section-divider" />
          <section className="py-24" style={{ background: '#0d0d0d' }}>
            <div className="max-w-5xl mx-auto px-6">
              <ScrollReveal className="text-center mb-12">
                <span className="section-tag">Full Comparison</span>
                <h2 className="section-title text-white mt-3" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
                  COMPARE <span className="gradient-text">FEATURES</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal>
                <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
                  <table className="w-full">
                    <thead>
                      <tr style={{ background: '#1a1a1a' }}>
                        <th className="text-left px-6 py-4 text-gray-400 text-sm font-medium">Feature</th>
                        {currentPlans.map(p => (
                          <th key={p.name} className="px-6 py-4 text-center text-sm font-bold" style={{ color: p.popular ? '#ff2d2d' : 'white', fontFamily: 'Rajdhani' }}>{p.name}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {allCompareFeatures.map((feature, i) => (
                        <tr key={feature} style={{ background: i % 2 === 0 ? '#111' : '#0f0f0f', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                          <td className="px-6 py-4 text-sm text-gray-300">{feature}</td>
                          {currentPlans.map(p => {
                            const isIncluded = (p.features || []).includes(feature)
                            const isMissing = (p.missing || []).includes(feature)
                            return (
                              <td key={p.name} className="px-6 py-4 text-center text-sm">
                                {isIncluded ? (
                                  <Check size={16} className="mx-auto" style={{ color: '#00c896' }} />
                                ) : isMissing ? (
                                  <X size={16} className="mx-auto text-gray-600" />
                                ) : (
                                  <span className="text-gray-500 font-medium">—</span>
                                )}
                              </td>
                            )
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </ScrollReveal>
            </div>
          </section>
        </>
      )}

      {/* FAQ teaser + CTA */}
      <section className="py-20 text-center" style={{ background: '#0a0a0a' }}>
        <ScrollReveal>
          <p className="text-gray-400 mb-2">Have questions? We have answers.</p>
          <NavLink to="/contact" className="text-red-500 hover:text-red-400 font-semibold flex items-center gap-1 justify-center mb-10">
            View our FAQ <ArrowRight size={14} />
          </NavLink>
          <div className="flex flex-wrap gap-4 justify-center">
            <NavLink to="/contact" className="btn-primary px-8 py-4 rounded-xl font-bold text-sm inline-flex items-center gap-2">
              Start 7-Day Free Trial <ArrowRight size={16} />
            </NavLink>
            <NavLink to="/trainers" className="btn-outline px-8 py-4 rounded-xl font-bold text-sm">
              Meet Our Trainers
            </NavLink>
          </div>
        </ScrollReveal>
      </section>

      <AnimatePresence>
        {editingPlan && (
          <PlanFormModal
            period={period}
            plan={editingPlan.plan}
            index={editingPlan.index}
            onClose={() => setEditingPlan(null)}
          />
        )}
        {isAddOpen && (
          <PlanFormModal
            period={period}
            onClose={() => setIsAddOpen(false)}
          />
        )}
      </AnimatePresence>
    </main>
  )
}
