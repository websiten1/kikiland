import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

function useCountdown(target) {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 })
  useEffect(() => {
    const calc = () => {
      const diff = target - Date.now()
      if (diff <= 0) return
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [target])
  return t
}

function Unit({ v, label }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div style={{
        fontFamily: 'Space Mono, monospace',
        fontSize: 'clamp(32px, 5vw, 56px)',
        fontWeight: 700,
        color: '#111111',
        lineHeight: 1,
        border: '0.5px solid #D0CBC3',
        padding: '16px 24px',
        minWidth: 80,
        textAlign: 'center',
      }}>
        {String(v).padStart(2, '0')}
      </div>
      <span style={{
        fontFamily: 'Space Mono, monospace',
        fontSize: 8,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: '#7A7570',
      }}>
        {label}
      </span>
    </div>
  )
}

export default function Promo() {
  const { ref, inView } = useInView(0.2)
  const { d, h, m, s } = useCountdown(new Date('2026-05-31T23:59:59'))

  return (
    <section
      ref={ref}
      id="promotii"
      style={{ background: '#E8E2D9', position: 'relative', overflow: 'hidden' }}
      className="section-pad"
    >
      <span
        className="ghost-num ghost-pulse"
        style={{ fontSize: 'clamp(200px, 28vw, 400px)', bottom: -60, right: -40 }}
      >
        15
      </span>

      <div className="construction-line" style={{ top: '50%', left: 0, right: 0, height: '0.5px' }} />

      <div className="wrap">
        <div className="promo-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow" style={{ marginBottom: 24 }}>LIMITED TIME OFFER</span>

            <h2 style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '-0.02em',
              color: '#111111',
              lineHeight: 1,
              marginBottom: 24,
            }}>
              PROMOTIA<br />LUNII MAI
            </h2>

            <div style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 'clamp(64px, 10vw, 100px)',
              fontWeight: 700,
              color: '#E63329',
              lineHeight: 1,
              marginBottom: 8,
            }}>
              15%
            </div>

            <p style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 18,
              fontWeight: 400,
              color: '#7A7570',
              marginBottom: 40,
              lineHeight: 1.5,
            }}>
              Reducere la Vopsitoria Auto.<br />
              <span style={{ fontSize: 13 }}>Valabila pentru lucrari programate in luna mai 2026.</span>
            </p>

            <div style={{ display: 'flex', gap: 12 }}>
              <a href="tel:+40751600001" className="btn-red">
                SUNA ACUM
              </a>
              <a href="#contact" className="btn-ghost">
                PROGRAMARE ONLINE
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 9,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: '#E63329',
              marginBottom: 32,
            }}>
              OFERTA EXPIRA IN:
            </div>

            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <Unit v={d} label="ZILE" />
              <div style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 40,
                color: '#D0CBC3',
                paddingTop: 16,
              }}>:</div>
              <Unit v={h} label="ORE" />
              <div style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 40,
                color: '#D0CBC3',
                paddingTop: 16,
              }}>:</div>
              <Unit v={m} label="MINUTE" />
              <div style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 40,
                color: '#D0CBC3',
                paddingTop: 16,
              }}>:</div>
              <Unit v={s} label="SECUNDE" />
            </div>

            <div style={{
              marginTop: 48,
              padding: '24px',
              border: '0.5px solid #D0CBC3',
              borderLeft: '3px solid #E63329',
            }}>
              <p style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 13,
                color: '#7A7570',
                lineHeight: 1.7,
              }}>
                Oferta se aplica lucrarilor de vopsitorie completa sau partiala.
                Nu se cumuleaza cu alte reduceri. Programarile se fac telefonic sau
                prin formularul de contact.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
