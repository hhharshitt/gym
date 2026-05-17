import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { securityConfig } from '../config/security'

const ADMIN_PASSWORD = securityConfig.adminPassword
const STORAGE_KEY = 'ironpulse_content'
const SESSION_KEY = 'ironpulse_admin_session'

// Default editable content — all text the gym head can change
const defaultContent = {
  // Home Hero
  'hero.tag': 'Premium Fitness Experience',
  'hero.title1': 'FORGE YOUR',
  'hero.title2': 'LEGEND',
  'hero.subtitle': 'Where elite athletes are born. World-class equipment, certified coaches, and a culture of excellence that transforms ordinary people into extraordinary athletes.',

  // Stats
  'stats.members': '5000',
  'stats.trainers': '50',
  'stats.years': '15',
  'stats.success': '98',

  // Programs
  'program.0.title': 'Strength & Power',
  'program.0.desc': 'Build raw strength with periodized programming and elite equipment.',
  'program.1.title': 'HIIT Cardio Blast',
  'program.1.desc': 'High-intensity intervals designed for maximum fat burn in minimal time.',
  'program.2.title': 'Yoga & Mobility',
  'program.2.desc': 'Enhance flexibility, balance, and mental clarity through expert-led sessions.',
  'program.3.title': 'Body Transformation',
  'program.3.desc': '12-week intensive program delivering visible results guaranteed.',
  'program.4.title': 'Combat Sports',
  'program.4.desc': 'Boxing, MMA, and martial arts training for all fitness levels.',
  'program.5.title': 'Sprint Conditioning',
  'program.5.desc': 'Athletic performance training trusted by competitive athletes.',

  // Why Us
  'whyus.title': 'NOT JUST A GYM.',
  'whyus.subtitle': 'A LIFESTYLE.',
  'whyus.desc': 'We built Iron Pulse on a simple belief: everyone deserves access to elite-level training. Our facility, coaches, and community exist to push you beyond what you thought possible.',
  'whyus.0.title': 'Elite Equipment',
  'whyus.0.desc': 'Over $2M invested in premium Technogym, Hammer Strength & Life Fitness machines.',
  'whyus.1.title': 'World-Class Coaches',
  'whyus.1.desc': 'Every trainer holds international certifications with 5+ years of competitive experience.',
  'whyus.2.title': 'Open 24/7',
  'whyus.2.desc': "Train on your schedule. Our doors never close — because your gains shouldn't either.",
  'whyus.3.title': 'Proven Results',
  'whyus.3.desc': '98% of our members achieve their primary goal within the first 90 days. Guaranteed.',

  // Pricing
  'price.starter': '49',
  'price.elite': '89',
  'price.pro': '149',

  // CTA
  'cta.title': 'YOUR TRANSFORMATION',
  'cta.title2': 'STARTS TODAY',
  'cta.subtitle': 'Join 5,000+ members who chose excellence. First 7 days completely free — no commitment, no credit card.',

  // Trainers page
  'trainers.tag': 'Expert Coaches',
  'trainers.title1': 'MEET THE',
  'trainers.title2': 'LEGENDS',
  'trainers.subtitle': 'Every trainer at Iron Pulse is a certified elite professional who has lived the journey themselves.',
  'trainer.0.name': 'Ryan Torres',
  'trainer.0.role': 'Head Strength Coach',
  'trainer.0.bio': 'Ryan is a nationally ranked powerlifter with 12 years of coaching experience. He specializes in building elite strength athletes and has helped over 300 clients reach their peak physical potential.',
  'trainer.0.session': '80',
  'trainer.1.name': 'Aisha Williams',
  'trainer.1.role': 'HIIT & Fat Loss Specialist',
  'trainer.1.bio': "Aisha holds a master's in Exercise Physiology and has competed in CrossFit regionals. Her science-backed approach to fat loss and conditioning has transformed hundreds of bodies.",
  'trainer.1.session': '70',
  'trainer.2.name': 'Kai Nakamura',
  'trainer.2.role': 'Combat Sports & MMA Coach',
  'trainer.2.bio': 'Former professional MMA fighter with a 18-4 record, Kai now dedicates his expertise to coaching fighters and fitness enthusiasts alike.',
  'trainer.2.session': '90',
  'trainer.3.name': 'Sofia Reyes',
  'trainer.3.role': 'Yoga & Mobility Expert',
  'trainer.3.bio': 'Sofia blends Eastern movement philosophy with modern sports science to create holistic wellness experiences.',
  'trainer.3.session': '65',
  'trainer.4.name': 'Marcus Grant',
  'trainer.4.role': 'Body Transformation Coach',
  'trainer.4.bio': 'Marcus has won 3 natural bodybuilding titles and uses his competitive knowledge to craft transformation programs.',
  'trainer.4.session': '75',
  'trainer.5.name': 'Emma Clarke',
  'trainer.5.role': 'Athletic Performance Coach',
  'trainer.5.bio': 'Emma is a former Division I sprinter who applies elite-level athletic training principles to help everyday athletes.',
  'trainer.5.session': '85',

  // Contact
  'contact.address': '42 Fitness Avenue, Midtown, New York, NY 10036',
  'contact.phone': '+1 (212) 555-0147',
  'contact.email': 'info@ironpulsefitness.com',
  'contact.hours': 'Mon-Fri: 8AM–8PM · Sat-Sun: 9AM–6PM',

  // Membership page
  'membership.tag': 'Pricing',
  'membership.title1': 'MEMBERSHIP',
  'membership.title2': 'PLANS',
  'membership.subtitle': 'Transparent pricing. No hidden fees. Cancel anytime. Choose the plan that fits your goals.',

  // Gallery
  'gallery.tag': 'Visual Journey',
  'gallery.title1': 'PHOTO',
  'gallery.title2': 'GALLERY',
  'gallery.subtitle': 'A glimpse inside the world of Iron Pulse — where limits are broken and legends are made.',
}

const defaultTrainers = [
  {
    id: 1, name: 'Ryan Torres', role: 'Head Strength Coach', img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600&q=80',
    specs: ['Powerlifting', 'Olympic Lifting', 'Strength & Conditioning'],
    bio: 'Ryan is a nationally ranked powerlifter with 12 years of coaching experience. He specializes in building elite strength athletes and has helped over 300 clients reach their peak physical potential.',
    session: 80, monthly: 599, rating: 4.9, reviews: 148, certs: ['NSCA-CSCS', 'USAW Level 2', 'FMS'],
    availability: 'Mon–Sat', clients: 42,
  },
  {
    id: 2, name: 'Aisha Williams', role: 'HIIT & Fat Loss Specialist', img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&q=80',
    specs: ['HIIT Training', 'Fat Loss', 'Sports Nutrition'],
    bio: "Aisha holds a master's in Exercise Physiology and has competed in CrossFit regionals. Her science-backed approach to fat loss and conditioning has transformed hundreds of bodies.",
    session: 70, monthly: 529, rating: 4.8, reviews: 201, certs: ['NASM-CPT', 'Precision Nutrition', 'CrossFit L2'],
    availability: 'Mon–Fri', clients: 55,
  },
  {
    id: 3, name: 'Kai Nakamura', role: 'Combat Sports & MMA Coach', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
    specs: ['MMA', 'Boxing', 'BJJ', 'Muay Thai'],
    bio: 'Former professional MMA fighter with a 18-4 record, Kai now dedicates his expertise to coaching fighters and fitness enthusiasts alike. His classes are intense, technical, and incredibly effective.',
    session: 90, monthly: 649, rating: 5.0, reviews: 89, certs: ['NASM-CPT', 'IBJJF Brown Belt', 'USA Boxing Coach'],
    availability: 'Tue–Sun', clients: 30,
  },
  {
    id: 4, name: 'Sofia Reyes', role: 'Yoga & Mobility Expert', img: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&q=80',
    specs: ['Vinyasa Yoga', 'Mobility', 'Recovery', 'Mindfulness'],
    bio: 'Sofia blends Eastern movement philosophy with modern sports science to create holistic wellness experiences. Her sessions improve flexibility, reduce injury risk, and build mental resilience.',
    session: 65, monthly: 479, rating: 4.9, reviews: 167, certs: ['RYT-500', 'FRC Specialist', 'NASM-CES'],
    availability: 'Mon–Fri', clients: 48,
  },
  {
    id: 5, name: 'Marcus Grant', role: 'Body Transformation Coach', img: 'https://images.unsplash.com/photo-1590239926044-4131cf2c6c76?w=600&q=80',
    specs: ['Body Recomposition', 'Hypertrophy', 'Nutrition Coaching'],
    bio: 'Marcus has won 3 natural bodybuilding titles and uses his competitive knowledge to craft transformation programs that deliver dramatic, sustainable results.',
    session: 75, monthly: 559, rating: 4.7, reviews: 124, certs: ['ACE-CPT', 'PN Level 2', 'IFBB Pro'],
    availability: 'Mon–Sat', clients: 38,
  },
  {
    id: 6, name: 'Emma Clarke', role: 'Athletic Performance Coach', img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&q=80',
    specs: ['Speed & Agility', 'Sprint Training', 'Sports Performance'],
    bio: 'Emma is a former Division I sprinter who applies elite-level athletic training principles to help everyday athletes unlock explosive power and superior conditioning.',
    session: 85, monthly: 620, rating: 4.8, reviews: 76, certs: ['NSCA-CSCS', 'USATF Level 2', 'TPI Certified'],
    availability: 'Tue–Sat', clients: 25,
  },
]

const defaultPlans = {
  monthly: [
    {
      name: 'Starter', price: 49, desc: 'Perfect for beginners',
      features: ['Full gym access (6AM–10PM)', 'Group fitness classes', 'Locker room & showers', 'Mobile app access', 'Fitness assessment'],
      missing: ['Personal training sessions', 'Nutrition planning', 'Guest passes', 'Recovery suite', 'Priority booking'],
      color: '#3b8eff', popular: false,
    },
    {
      name: 'Elite', price: 89, desc: 'Our most popular plan',
      features: ['Full gym access 24/7', 'Unlimited group classes', 'Locker room & showers', 'Mobile app access', 'Fitness assessment', '2 PT sessions/month', 'Basic nutrition plan', '2 guest passes/month', 'Priority class booking'],
      missing: ['Recovery suite access', 'VIP locker room'],
      color: '#ff2d2d', popular: true,
    },
    {
      name: 'Pro', price: 149, desc: 'For serious athletes',
      features: ['Full gym access 24/7', 'Unlimited group classes', 'Locker room & showers', 'Mobile app access', 'Fitness assessment', 'Unlimited PT sessions', 'Custom meal plan', '5 guest passes/month', 'Priority booking', 'Recovery suite access', 'VIP locker room'],
      missing: [],
      color: '#ff6b1a', popular: false,
    },
  ],
  quarterly: [
    { name: 'Starter', price: 129, desc: 'Save 12%', features: ['Full gym access (6AM–10PM)', 'Group fitness classes', 'Locker room & showers', 'Mobile app access', 'Fitness assessment'], missing: ['Personal training sessions', 'Nutrition planning', 'Guest passes', 'Recovery suite', 'Priority booking'], color: '#3b8eff', popular: false },
    { name: 'Elite', price: 229, desc: 'Save 14% — Best seller', features: ['Full gym access 24/7', 'Unlimited group classes', 'Locker room & showers', 'Mobile app access', 'Fitness assessment', '2 PT sessions/month', 'Basic nutrition plan', '2 guest passes/month', 'Priority class booking'], missing: ['Recovery suite access', 'VIP locker room'], color: '#ff2d2d', popular: true },
    { name: 'Pro', price: 379, desc: 'Save 15%', features: ['Full gym access 24/7', 'Unlimited group classes', 'Locker room & showers', 'Mobile app access', 'Fitness assessment', 'Unlimited PT sessions', 'Custom meal plan', '5 guest passes/month', 'Priority booking', 'Recovery suite access', 'VIP locker room'], missing: [], color: '#ff6b1a', popular: false },
  ],
  yearly: [
    { name: 'Starter', price: 449, desc: 'Save 23%', features: ['Full gym access (6AM–10PM)', 'Group fitness classes', 'Locker room & showers', 'Mobile app access', 'Fitness assessment'], missing: ['Personal training sessions', 'Nutrition planning', 'Guest passes', 'Recovery suite', 'Priority booking'], color: '#3b8eff', popular: false },
    { name: 'Elite', price: 799, desc: 'Save 25% — Best Value', features: ['Full gym access 24/7', 'Unlimited group classes', 'Locker room & showers', 'Mobile app access', 'Fitness assessment', '2 PT sessions/month', 'Basic nutrition plan', '2 guest passes/month', 'Priority class booking'], missing: ['Recovery suite access', 'VIP locker room'], color: '#ff2d2d', popular: true },
    { name: 'Pro', price: 1349, desc: 'Save 25%', features: ['Full gym access 24/7', 'Unlimited group classes', 'Locker room & showers', 'Mobile app access', 'Fitness assessment', 'Unlimited PT sessions', 'Custom meal plan', '5 guest passes/month', 'Priority booking', 'Recovery suite access', 'VIP locker room'], missing: [], color: '#ff6b1a', popular: false },
  ],
}

const defaultGallery = [
  { id: 1, src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80', cat: 'Workout', span: 'tall' },
  { id: 2, src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80', cat: 'Weightlifting', span: 'normal' },
  { id: 3, src: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80', cat: 'Cardio', span: 'normal' },
  { id: 4, src: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&q=80', cat: 'Yoga', span: 'tall' },
  { id: 5, src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80', cat: 'Weightlifting', span: 'normal' },
  { id: 6, src: 'https://images.unsplash.com/photo-1604480132736-44c188fe4d20?w=800&q=80', cat: 'Cardio', span: 'normal' },
  { id: 7, src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80', cat: 'Workout', span: 'normal' },
  { id: 8, src: 'https://images.unsplash.com/photo-1549476464-37392f717541?w=800&q=80', cat: 'Yoga', span: 'normal' },
  { id: 9, src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80', cat: 'Weightlifting', span: 'tall' },
  { id: 10, src: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=80', cat: 'Workout', span: 'normal' },
  { id: 11, src: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=800&q=80', cat: 'Cardio', span: 'normal' },
  { id: 12, src: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80', cat: 'Yoga', span: 'normal' },
]

const defaultFaqs = [
  { id: 1, q: 'Do you offer a free trial?', a: 'Yes! All new members get a 7-day free trial with full access to the gym, group classes, and one complimentary personal training session. No credit card required.' },
  { id: 2, q: 'Can I freeze my membership?', a: 'Absolutely. You can freeze your membership for up to 3 months per year at no additional cost. Simply contact our front desk or use the mobile app.' },
  { id: 3, q: 'What are the gym hours?', a: 'Iron Pulse is open 24/7 for Elite and Pro members. Starter members have access from 6:00 AM to 10:00 PM Monday through Sunday.' },
  { id: 4, q: 'Do you offer corporate memberships?', a: 'Yes! We offer special corporate wellness packages for teams of 5 or more. Contact us for customized pricing and benefit packages.' },
  { id: 5, q: 'What equipment do you have?', a: 'We stock over $2M of premium Technogym, Hammer Strength, and Life Fitness equipment including free weights up to 200lbs, 50+ cardio machines, turf zone, and a dedicated functional training area.' },
  { id: 6, q: 'Are personal training sessions included?', a: 'Personal training sessions are included with Elite (2/month) and Pro (unlimited) plans. Additional sessions can be purchased à la carte for any membership tier.' },
]

const AdminContext = createContext(null)

export function AdminProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem(SESSION_KEY) === 'true'
  })
  const [content, setContent] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? { ...defaultContent, ...JSON.parse(saved) } : { ...defaultContent }
    } catch {
      return { ...defaultContent }
    }
  })
  const [editMode, setEditMode] = useState(false)

  const [trainers, setTrainers] = useState(() => {
    try {
      const saved = localStorage.getItem('ironpulse_trainers')
      return saved ? JSON.parse(saved) : defaultTrainers
    } catch {
      return defaultTrainers
    }
  })

  const [plans, setPlans] = useState(() => {
    try {
      const saved = localStorage.getItem('ironpulse_plans')
      return saved ? JSON.parse(saved) : defaultPlans
    } catch {
      return defaultPlans
    }
  })

  const [gallery, setGallery] = useState(() => {
    try {
      const saved = localStorage.getItem('ironpulse_gallery')
      return saved ? JSON.parse(saved) : defaultGallery
    } catch {
      return defaultGallery
    }
  })

  const [faqs, setFaqs] = useState(() => {
    try {
      const saved = localStorage.getItem('ironpulse_faqs')
      return saved ? JSON.parse(saved) : defaultFaqs
    } catch {
      return defaultFaqs
    }
  })

  useEffect(() => {
    if (editMode) {
      document.body.classList.add('edit-mode-active')
    } else {
      document.body.classList.remove('edit-mode-active')
    }
  }, [editMode])

  const login = useCallback((password) => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true)
      sessionStorage.setItem(SESSION_KEY, 'true')
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    setIsAdmin(false)
    setEditMode(false)
    sessionStorage.removeItem(SESSION_KEY)
  }, [])

  const updateContent = useCallback((key, value) => {
    setContent(prev => {
      const updated = { ...prev, [key]: value }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const addTrainer = useCallback((newTrainer) => {
    setTrainers(prev => {
      const updated = [...prev, { ...newTrainer, id: Date.now() }]
      localStorage.setItem('ironpulse_trainers', JSON.stringify(updated))
      return updated
    })
  }, [])

  const updateTrainer = useCallback((id, updatedFields) => {
    setTrainers(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, ...updatedFields } : t)
      localStorage.setItem('ironpulse_trainers', JSON.stringify(updated))
      return updated
    })
  }, [])

  const deleteTrainer = useCallback((id) => {
    setTrainers(prev => {
      const updated = prev.filter(t => t.id !== id)
      localStorage.setItem('ironpulse_trainers', JSON.stringify(updated))
      return updated
    })
  }, [])

  const addPlan = useCallback((period, newPlan) => {
    setPlans(prev => {
      const updated = {
        ...prev,
        [period]: [...(prev[period] || []), newPlan]
      }
      localStorage.setItem('ironpulse_plans', JSON.stringify(updated))
      return updated
    })
  }, [])

  const updatePlan = useCallback((period, index, updatedPlan) => {
    setPlans(prev => {
      const periodPlans = [...(prev[period] || [])]
      periodPlans[index] = updatedPlan
      const updated = { ...prev, [period]: periodPlans }
      localStorage.setItem('ironpulse_plans', JSON.stringify(updated))
      return updated
    })
  }, [])

  const deletePlan = useCallback((period, index) => {
    setPlans(prev => {
      const periodPlans = (prev[period] || []).filter((_, i) => i !== index)
      const updated = { ...prev, [period]: periodPlans }
      localStorage.setItem('ironpulse_plans', JSON.stringify(updated))
      return updated
    })
  }, [])

  const addGalleryImage = useCallback((newImg) => {
    setGallery(prev => {
      const updated = [...prev, { ...newImg, id: Date.now() }]
      localStorage.setItem('ironpulse_gallery', JSON.stringify(updated))
      return updated
    })
  }, [])

  const updateGalleryImage = useCallback((id, updatedImg) => {
    setGallery(prev => {
      const updated = prev.map(img => img.id === id ? { ...img, ...updatedImg } : img)
      localStorage.setItem('ironpulse_gallery', JSON.stringify(updated))
      return updated
    })
  }, [])

  const deleteGalleryImage = useCallback((id) => {
    setGallery(prev => {
      const updated = prev.filter(img => img.id !== id)
      localStorage.setItem('ironpulse_gallery', JSON.stringify(updated))
      return updated
    })
  }, [])

  const addFaq = useCallback((newFaq) => {
    setFaqs(prev => {
      const updated = [...prev, { ...newFaq, id: Date.now() }]
      localStorage.setItem('ironpulse_faqs', JSON.stringify(updated))
      return updated
    })
  }, [])

  const updateFaq = useCallback((id, updatedFaq) => {
    setFaqs(prev => {
      const updated = prev.map(faq => faq.id === id ? { ...faq, ...updatedFaq } : faq)
      localStorage.setItem('ironpulse_faqs', JSON.stringify(updated))
      return updated
    })
  }, [])

  const deleteFaq = useCallback((id) => {
    setFaqs(prev => {
      const updated = prev.filter(faq => faq.id !== id)
      localStorage.setItem('ironpulse_faqs', JSON.stringify(updated))
      return updated
    })
  }, [])

  const resetContent = useCallback(() => {
    setContent({ ...defaultContent })
    localStorage.removeItem(STORAGE_KEY)
    setTrainers(defaultTrainers)
    localStorage.removeItem('ironpulse_trainers')
    setPlans(defaultPlans)
    localStorage.removeItem('ironpulse_plans')
    setGallery(defaultGallery)
    localStorage.removeItem('ironpulse_gallery')
    setFaqs(defaultFaqs)
    localStorage.removeItem('ironpulse_faqs')
  }, [])

  const get = useCallback((key) => content[key] ?? defaultContent[key] ?? '', [content])

  return (
    <AdminContext.Provider
      value={{
        isAdmin, login, logout, content, get, updateContent, resetContent, editMode, setEditMode,
        trainers, addTrainer, updateTrainer, deleteTrainer,
        plans, addPlan, updatePlan, deletePlan,
        gallery, addGalleryImage, updateGalleryImage, deleteGalleryImage,
        faqs, addFaq, updateFaq, deleteFaq
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  return useContext(AdminContext)
}
