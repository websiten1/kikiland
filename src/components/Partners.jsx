import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const partners = [
  { name: 'AXERIA',    sub: 'IASI' },
  { name: 'GRAWE',     sub: '' },
  { name: 'ALLIANZ',   sub: '' },
  { name: 'GROUPAMA',  sub: '' },
  { name: 'RCA',       sub: '' },
  { name: 'ASIROM',    sub: 'VIENNA INSURANCE' },
  { name: 'GENERALI',  sub: '' },
  { name: 'OMNIASIG',  sub: 'VIENNA INSURANCE' },
  { name: 'HELLAS',    sub: 'DIRECT' },
]

export default function Partners() {
  const { ref, inView } = useInView(0.15)

  return (
    <section
      id="parteneri"
      ref={ref}
      style={{ background: '#111111', position: 'relative', overflow: 'hidden' }}
      className="section-pad"
    >
      <div className="construction-line" style={{
        top: 0, bottom: 0, left: '25%', width: '0.5px',
        background: 'rgba(232,226,217,0.08)',
      }} />
      <div className="construction-line" style={{
        top: 0, bottom: 0, left: '50%', width: '0.5px',
        background: 'rgba(232,226,217,0.08)',
      }} />
      <div className="construction-line" style={{
        top: 0, bottom: 0, left: '75%', width: '0.5px',
        background: 'rgba(232,226,217,0.08)',
      }} />

      <div className="wrap">
        <div className="partners-header-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 80, alignItems: 'start', marginBottom: 64 }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow" style={{ marginBottom: 20 }}>TRUSTED BY</span>
            <h2 className="section-title" style={{ color: '#FFFFFF', fontSize: 'clamp(28px, 3vw, 40px)' }}>
              PARTENERI<br />DE INCREDERE
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 16,
              color: '#7A7570',
              lineHeight: 1.7,
              paddingTop: 52,
            }}
          >
            Colaboram direct cu principalii asiguratori din Romania. Tu nu trebuie sa te ocupi de birocratie — noi gestionam totul.
          </motion.p>
        </div>

        <div className="partners-logo-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          borderTop: '0.5px solid rgba(208,203,195,0.2)',
          borderLeft: '0.5px solid rgba(208,203,195,0.2)',
        }}>
          {partners.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              style={{
                padding: '36px 32px',
                borderRight: '0.5px solid rgba(208,203,195,0.2)',
                borderBottom: '0.5px solid rgba(208,203,195,0.2)',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                cursor: 'default',
                transition: 'background 200ms',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
            >
              <span style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 16,
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#C4B49A',
              }}>
                {p.name}
              </span>
              {p.sub && (
                <span style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 8,
                  letterSpacing: '0.2em',
                  color: '#7A7570',
                  textTransform: 'uppercase',
                }}>
                  {p.sub}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
