import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Tag, Phone } from 'lucide-react'

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const calc = () => {
      const diff = targetDate - Date.now()
      if (diff <= 0) return
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  return timeLeft
}

function CountUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="w-16 h-16 md:w-20 md:h-20 rounded-sm flex items-center justify-center mb-2 border"
        style={{ background: 'rgba(212,175,55,0.1)', borderColor: 'rgba(212,175,55,0.3)' }}
      >
        <span className="font-mono font-bold text-2xl md:text-3xl" style={{ color: '#D4AF37' }}>
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-xs text-gray-500 uppercase tracking-wider">{label}</span>
    </div>
  )
}

export default function Promo() {
  const { ref, inView } = useInView(0.2)
  const endOfMay = new Date('2026-05-31T23:59:59')
  const countdown = useCountdown(endOfMay)

  return (
    <section id="promotii" ref={ref} className="section-padding relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #1a1a1a 0%, #1e2433 50%, #1a1a1a 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(14,165,233,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div
            className="rounded-sm p-10 md:p-16 text-center border border-glow"
            style={{
              background: 'rgba(212,175,55,0.03)',
              borderColor: 'rgba(212,175,55,0.3)',
            }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)' }}
            >
              <Tag size={14} style={{ color: '#D4AF37' }} />
              <span className="font-mono text-xs tracking-widest uppercase" style={{ color: '#D4AF37' }}>
                Promotia Lunii Mai 2026
              </span>
            </div>

            <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4 leading-tight">
              Reducere{' '}
              <span className="shimmer-text">15%</span>
              {' '}la<br />
              Vopsitoria Auto
            </h2>

            <p className="text-gray-400 text-lg mb-4 max-w-xl mx-auto">
              Profita de oferta noastra limitata si beneficiaza de o vopsitorie de calitate premium la un pret special.
            </p>
            <p className="text-gray-600 text-sm mb-12">
              *Oferta valabila pentru lucrari programate in luna mai 2026.
            </p>

            <div className="flex justify-center items-center gap-4 md:gap-8 mb-12">
              <CountUnit value={countdown.days} label="Zile" />
              <div className="text-2xl font-bold mb-6" style={{ color: '#D4AF37' }}>:</div>
              <CountUnit value={countdown.hours} label="Ore" />
              <div className="text-2xl font-bold mb-6" style={{ color: '#D4AF37' }}>:</div>
              <CountUnit value={countdown.minutes} label="Minute" />
              <div className="text-2xl font-bold mb-6" style={{ color: '#D4AF37' }}>:</div>
              <CountUnit value={countdown.seconds} label="Secunde" />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+40751600001" className="btn-gold flex items-center justify-center gap-2">
                <Phone size={16} />
                Suna Acum
              </a>
              <a href="#contact" className="btn-outline">
                Solicita Programare
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
