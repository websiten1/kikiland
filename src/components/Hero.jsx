import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Shield, Clock, Award } from 'lucide-react'

const GeometricLines = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <svg className="absolute top-0 right-0 w-1/2 h-full opacity-10" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
          <stop offset="50%" stopColor="#D4AF37" stopOpacity="1" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.line
        x1="600" y1="0" x2="200" y2="800"
        stroke="url(#lineGrad)" strokeWidth="1"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
      />
      <motion.line
        x1="500" y1="0" x2="100" y2="800"
        stroke="url(#lineGrad)" strokeWidth="0.5"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: 0.8 }}
      />
      <motion.line
        x1="450" y1="0" x2="0" y2="600"
        stroke="url(#lineGrad)" strokeWidth="0.3"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: 1.1 }}
      />
      <motion.circle
        cx="500" cy="150" r="80"
        fill="none" stroke="#0EA5E9" strokeWidth="0.5"
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 0.3 }}
        transition={{ duration: 1.5, delay: 1 }}
      />
      <motion.circle
        cx="500" cy="150" r="120"
        fill="none" stroke="#0EA5E9" strokeWidth="0.3"
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 0.15 }}
        transition={{ duration: 1.5, delay: 1.3 }}
      />
    </svg>
    <div className="absolute bottom-0 left-0 w-full h-1/3"
      style={{ background: 'linear-gradient(to top, #1a1a1a, transparent)' }}
    />
  </div>
)

const stats = [
  { icon: Award, value: '20+', label: 'Ani Experienta' },
  { icon: Shield, value: '5000+', label: 'Clienti Satisfacuti' },
  { icon: Clock, value: '8:30-17:00', label: 'Program zilnic' },
]

export default function Hero() {
  return (
    <section
      id="acasa"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden noise-overlay"
      style={{
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 40%, #1e2433 70%, #1a1a1a 100%)',
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 60% 40%, rgba(14,165,233,0.08) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(212,175,55,0.06) 0%, transparent 50%)',
        }}
      />

      <GeometricLines />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-32 pb-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-px w-12" style={{ background: '#D4AF37' }} />
            <span className="font-mono text-xs tracking-[0.4em] uppercase" style={{ color: '#D4AF37' }}>
              Service Auto Premium — Iasi
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display font-bold leading-[1.05] mb-6"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
          >
            <span className="block text-white">KIKI LAND</span>
            <span className="block shimmer-text">AUTO</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed mb-4 max-w-2xl"
          >
            Excelenta in Service Auto
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-base md:text-lg text-gray-500 leading-relaxed mb-10 max-w-2xl"
          >
            Expertise <span style={{ color: '#D4AF37' }}>20+ ani</span>. Tehnologie de ultima generatie.
            Rezultate impecabile pentru masina ta.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap gap-4 mb-20"
          >
            <a href="#contact" className="btn-primary">
              Solicita Oferta
            </a>
            <a href="#servicii" className="btn-outline">
              Serviciile Noastre
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="grid grid-cols-3 gap-8 md:gap-16 max-w-2xl"
          >
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                  <Icon size={14} style={{ color: '#D4AF37' }} />
                  <span
                    className="font-display font-bold text-2xl md:text-3xl text-white"
                  >
                    {value}
                  </span>
                </div>
                <span className="text-xs text-gray-500 uppercase tracking-wider">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-600 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={20} className="text-gray-600" />
        </motion.div>
      </motion.div>
    </section>
  )
}
