import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const testimonials = [
  {
    text: 'Am venit la KIKI LAND AUTO dupa un accident minor si am ramas placut surprins de profesionalismul echipei. Masina arata ca noua, au gestionat tot cu asigurarea si am primit-o in termenul promis.',
    name: 'ALEXANDRU MUNTEANU',
    role: 'CLIENT FIDEL — 5 ANI',
    rating: 5,
    ghost: '01',
  },
  {
    text: 'Servicii excelente! Am venit pentru vopsitorie si rezultatul a depasit asteptarile mele. Culorile potrivite perfect, finisaj impecabil. Pretul a fost corect si echipa foarte amabila.',
    name: 'MARIA COSTESCU',
    role: 'CLIENT — BMW SERIA 3',
    rating: 5,
    ghost: '02',
  },
  {
    text: 'M-am adresat lor pentru o diagnoza computerizata complexa. Au identificat problema rapid, au explicat clar ce trebuie facut si au rezolvat totul. Un service de incredere, chiar si pentru masini premium.',
    name: 'BOGDAN IFTIMIE',
    role: 'CLIENT — MERCEDES-BENZ',
    rating: 5,
    ghost: '03',
  },
  {
    text: 'Dupa ce am incercat mai multe service-uri din Iasi, am ajuns la KIKI LAND AUTO si nu am mai plecat. Calitate, onestitate si rapiditate — exact ce iti trebuie.',
    name: 'CRISTINA POPA',
    role: 'CLIENT — VOLKSWAGEN GOLF',
    rating: 5,
    ghost: '04',
  },
  {
    text: 'Am beneficiat de masina de schimb in timp ce masina mea era in reparatie. Comunicare excelenta pe toata perioada, fara surprize neplacute. Exact asa arata un service profesionist.',
    name: 'RADU STANCU',
    role: 'CLIENT — AUDI A4',
    rating: 5,
    ghost: '05',
  },
]

function TestimonialCard({ t, active }) {
  return (
    <div
      style={{
        background: '#FFFFFF',
        border: '0.5px solid #D0CBC3',
        borderTop: active ? '3px solid #E63329' : '3px solid transparent',
        padding: '36px 32px',
        position: 'relative',
        overflow: 'hidden',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'border-top 200ms',
      }}
    >
      <span
        className="ghost-num ghost-pulse"
        style={{ fontSize: 140, bottom: -20, right: -10 }}
      >
        {t.ghost}
      </span>

      <div style={{
        fontFamily: 'Space Mono, monospace',
        fontSize: 12,
        color: '#E63329',
        letterSpacing: '0.1em',
        marginBottom: 24,
      }}>
        {'★'.repeat(t.rating)}
      </div>

      <p style={{
        fontFamily: 'Space Grotesk, sans-serif',
        fontSize: 15,
        fontWeight: 400,
        fontStyle: 'italic',
        color: '#111111',
        lineHeight: 1.75,
        flexGrow: 1,
        marginBottom: 32,
      }}>
        "{t.text}"
      </p>

      <div className="divider" style={{ marginBottom: 20 }} />

      <div>
        <div style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 13,
          fontWeight: 600,
          color: '#111111',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          marginBottom: 4,
        }}>
          {t.name}
        </div>
        <div style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: 8,
          color: '#7A7570',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}>
          {t.role}
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const { ref, inView } = useInView(0.1)
  const [page, setPage] = useState(0)
  const total = Math.ceil(testimonials.length / 3)

  const visible = testimonials.slice(page * 3, page * 3 + 3)

  return (
    <section
      id="testimoniale"
      ref={ref}
      style={{ background: '#F5F2EE', position: 'relative', overflow: 'hidden' }}
      className="section-pad"
    >
      <div className="construction-line" style={{ top: 0, bottom: 0, left: '33.333%', width: '0.5px' }} />
      <div className="construction-line" style={{ top: 0, bottom: 0, left: '66.666%', width: '0.5px' }} />

      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64 }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow" style={{ marginBottom: 20 }}>SATISFIED CLIENTS</span>
            <h2 className="section-title" style={{ color: '#111111' }}>
              MARTURII<br />CLIENTI
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ display: 'flex', gap: 0, alignSelf: 'flex-end' }}
          >
            {Array.from({ length: total }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                style={{
                  width: 40,
                  height: 40,
                  background: i === page ? '#111111' : 'transparent',
                  border: '0.5px solid #D0CBC3',
                  borderLeft: i > 0 ? 'none' : '0.5px solid #D0CBC3',
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 11,
                  color: i === page ? '#FFFFFF' : '#7A7570',
                  cursor: 'pointer',
                  transition: 'background 200ms, color 200ms',
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </button>
            ))}
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="testimonials-card-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 0,
              border: '0.5px solid #D0CBC3',
            }}
          >
            {visible.map((t, i) => (
              <div
                key={t.name}
                style={{ borderRight: i < 2 ? '0.5px solid #D0CBC3' : 'none' }}
              >
                <TestimonialCard t={t} active={i === 0} />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
