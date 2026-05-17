import { useState } from 'react'
import ScrollReveal from './ScrollReveal'

export default function BMICalc() {
  const [height, setHeight] = useState(170)
  const [weight, setWeight] = useState(70)
  const [unit, setUnit] = useState('metric')

  const calcBMI = () => {
    if (unit === 'metric') {
      const h = height / 100
      return (weight / (h * h)).toFixed(1)
    } else {
      return ((weight / (height * height)) * 703).toFixed(1)
    }
  }

  const bmi = calcBMI()
  const getCategory = (b) => {
    if (b < 18.5) return { label: 'Underweight', color: '#3b8eff' }
    if (b < 25) return { label: 'Normal Weight', color: '#00c896' }
    if (b < 30) return { label: 'Overweight', color: '#ffcc00' }
    return { label: 'Obese', color: '#ff2d2d' }
  }
  const cat = getCategory(parseFloat(bmi))
  const bmiPercent = Math.min(((parseFloat(bmi) - 10) / 30) * 100, 100)

  return (
    <section className="py-24" style={{ background: '#0a0a0a' }}>
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal className="text-center mb-12">
          <span className="section-tag">Health Check</span>
          <h2 className="section-title text-white mt-3" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
            BMI <span className="gradient-text">CALCULATOR</span>
          </h2>
          <p className="text-gray-400 mt-4">Check your Body Mass Index and get a personalized fitness recommendation.</p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="glass rounded-3xl p-8 md:p-12" style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)' }}>
            {/* Unit toggle */}
            <div className="flex items-center justify-center gap-3 mb-10">
              {['metric', 'imperial'].map(u => (
                <button
                  key={u}
                  onClick={() => setUnit(u)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold capitalize transition-all ${unit === u ? 'btn-primary text-white' : 'text-gray-400 hover:text-white'}`}
                  style={unit !== u ? { background: 'rgba(255,255,255,0.05)' } : {}}
                >
                  {u}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-7">
                {/* Height */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-white font-semibold text-sm">Height</label>
                    <span className="gradient-text font-bold text-lg">{height} {unit === 'metric' ? 'cm' : 'in'}</span>
                  </div>
                  <input
                    type="range"
                    min={unit === 'metric' ? 120 : 48}
                    max={unit === 'metric' ? 220 : 84}
                    value={height}
                    onChange={e => setHeight(+e.target.value)}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer"
                    style={{ accentColor: '#ff2d2d', background: `linear-gradient(to right, #ff2d2d ${((height - (unit === 'metric' ? 120 : 48)) / ((unit === 'metric' ? 220 : 84) - (unit === 'metric' ? 120 : 48))) * 100}%, rgba(255,255,255,0.1) 0%)` }}
                  />
                </div>
                {/* Weight */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-white font-semibold text-sm">Weight</label>
                    <span className="gradient-text font-bold text-lg">{weight} {unit === 'metric' ? 'kg' : 'lbs'}</span>
                  </div>
                  <input
                    type="range"
                    min={unit === 'metric' ? 30 : 66}
                    max={unit === 'metric' ? 200 : 440}
                    value={weight}
                    onChange={e => setWeight(+e.target.value)}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer"
                    style={{ accentColor: '#ff2d2d', background: `linear-gradient(to right, #ff2d2d ${((weight - (unit === 'metric' ? 30 : 66)) / ((unit === 'metric' ? 200 : 440) - (unit === 'metric' ? 30 : 66))) * 100}%, rgba(255,255,255,0.1) 0%)` }}
                  />
                </div>
              </div>

              {/* Result */}
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="w-36 h-36 rounded-full flex flex-col items-center justify-center relative" style={{ border: '3px solid', borderColor: cat.color, boxShadow: `0 0 30px ${cat.color}40` }}>
                  <span className="section-title text-white" style={{ fontSize: '2.8rem' }}>{bmi}</span>
                  <span className="text-gray-400 text-xs uppercase tracking-widest">BMI</span>
                </div>
                <span className="font-bold text-lg" style={{ color: cat.color }}>{cat.label}</span>
                <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${bmiPercent}%`, background: `linear-gradient(90deg, #3b8eff, #00c896, #ffcc00, #ff2d2d)` }} />
                </div>
                <div className="flex justify-between w-full text-xs text-gray-500">
                  <span>10</span><span>18.5</span><span>25</span><span>30</span><span>40</span>
                </div>
                <p className="text-gray-400 text-sm text-center mt-2">
                  {cat.label === 'Normal Weight' ? '✅ Great! Maintain with our programs.' : '🎯 Our trainers can help you reach your ideal weight.'}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
