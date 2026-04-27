import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Alexandru Munteanu',
    role: 'Client fidel — 5 ani',
    text: 'Am venit la KIKI LAND AUTO dupa un accident minor si am ramas placut surprins de profesionalismul echipei. Masina arata ca noua, au gestionat tot cu asigurarea si am primit-o in termenul promis. Recomand cu toata increderea!',
    rating: 5,
  },
  {
    name: 'Maria Costescu',
    role: 'Client — BMW Seria 3',
    text: 'Servicii excelente! Am venit pentru vopsitorie si rezultatul a depasit asteptarile mele. Culorile potrivite perfect, finisaj impecabil. Pretul a fost corect si echipa foarte amabila. Voi reveni cu siguranta.',
    rating: 5,
  },
  {
    name: 'Bogdan Iftimie',
    role: 'Client — Mercedes-Benz',
    text: 'M-am adresat lor pentru o diagnoza computerizata complexa. Au identificat problema rapid, au explicat clar ce trebuie facut si au rezolvat totul cu profesionalism. Un service in care poti sa ai incredere, chiar si pentru masini premium.',
    rating: 5,
  },
  {
    name: 'Cristina Popa',
    role: 'Client — Volkswagen Golf',
    text: 'Dupa ce am incercat mai multe service-uri din Iasi, am ajuns la KIKI LAND AUTO si nu am mai plecat. Calitate, onestitate si rapiditate — ce iti trebuie mai mult? Recomand tuturor prietenilor mei.',
    rating: 5,
  },
  {
    name: 'Radu Stancu',
    role: 'Client — Audi A4',
    text: 'Am beneficiat de masina de schimb in timp ce masina mea era in reparatie. Comunicare excelenta pe toata perioada, fara surprize neplacute. Exact asa arata un service profesionist.',
    rating: 5,
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < count ? '#D4AF37' : 'none'}
          style={{ color: i < count ? '#D4AF37' : '#444' }}
        />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const { ref, inView } = useInView(0.2)
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent(c => (c + 1) % testimonials.length)

  const visible = [
    testimonials[(current) % testimonials.length],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ]

  return (
    <section id="testimoniale" ref={ref} className="section-padding mesh-bg">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12" style={{ background: '#D4AF37' }} />
            <span className="font-mono text-xs tracking-[0.4em] uppercase" style={{ color: '#D4AF37' }}>
              Clientii Nostri
            </span>
            <div className="h-px w-12" style={{ background: '#D4AF37' }} />
          </div>

          <h2 className="section-title text-white mb-4">
            Ce Spun <span className="gold-gradient">Clientii</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Increderea clientilor este cea mai valoroasa confirmare a calitatii serviciilor noastre.
          </p>
        </motion.div>

        <div className="hidden lg:grid grid-cols-3 gap-6 mb-10">
          {visible.map((t, i) => (
            <motion.div
              key={`${current}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-dark rounded-sm p-8 flex flex-col relative"
              style={{ borderColor: i === 0 ? 'rgba(212,175,55,0.3)' : 'rgba(42,42,42,1)' }}
            >
              <Quote size={32} className="mb-6 opacity-20" style={{ color: '#D4AF37' }} />
              <p className="text-gray-400 leading-relaxed mb-8 flex-1 text-sm italic">
                "{t.text}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white text-sm">{t.name}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{t.role}</p>
                </div>
                <Stars count={t.rating} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="lg:hidden mb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="card-dark rounded-sm p-8"
              style={{ borderColor: 'rgba(212,175,55,0.3)' }}
            >
              <Quote size={32} className="mb-6 opacity-20" style={{ color: '#D4AF37' }} />
              <p className="text-gray-400 leading-relaxed mb-8 italic text-sm">
                "{testimonials[current].text}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white text-sm">{testimonials[current].name}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{testimonials[current].role}</p>
                </div>
                <Stars count={testimonials[current].rating} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-sm flex items-center justify-center transition-all duration-300
              border text-gray-400 hover:text-white"
            style={{ borderColor: 'rgba(212,175,55,0.3)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,175,55,0.1)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="h-1 rounded-full transition-all duration-300"
                style={{
                  width: i === current ? '2rem' : '0.5rem',
                  background: i === current ? '#D4AF37' : 'rgba(212,175,55,0.3)',
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-sm flex items-center justify-center transition-all duration-300
              border text-gray-400 hover:text-white"
            style={{ borderColor: 'rgba(212,175,55,0.3)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,175,55,0.1)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
