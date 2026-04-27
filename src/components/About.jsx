import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const stats = [
  {
    num: '20+',
    label: 'YEARS OF EXPERTISE',
    text: 'Doua decenii de experienta multimarca. Fiecare masina tratata cu aceeasi atentie si precizie.',
    ghost: '01',
  },
  {
    num: '5K+',
    label: 'SATISFIED CLIENTS',
    text: 'Mii de clienti care revin. Increderea lor este masura reala a calitatii noastre.',
    ghost: '02',
  },
  {
    num: '6',
    label: 'SPECIALIZATIONS',
    text: 'De la mecanica la vopsitorie — solutii complete sub un singur acoperis.',
    ghost: '03',
  },
]

export default function About() {
  const { ref, inView } = useInView(0.15)

  return (
    <section
      id="despre"
      ref={ref}
      style={{ background: '#F5F2EE', position: 'relative', overflow: 'hidden' }}
      className="section-pad"
    >
      {/* construction lines */}
      <div className="construction-line" style={{ top: 0, bottom: 0, left: '33.333%', width: '0.5px' }} />
      <div className="construction-line" style={{ top: 0, bottom: 0, left: '66.666%', width: '0.5px' }} />

      <div className="wrap">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 64 }}
        >
          <span className="eyebrow" style={{ marginBottom: 20 }}>WHY CHOOSE US</span>
          <h2 className="section-title" style={{ color: '#111111', maxWidth: 640 }}>
            PRECIZIE ELVEȚIANĂ.<br />CALITATE GARANTATĂ.
          </h2>
        </motion.div>

        <div className="about-stats-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 0,
          borderTop: '0.5px solid #D0CBC3',
          borderLeft: '0.5px solid #D0CBC3',
        }}>
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              style={{
                position: 'relative',
                padding: '48px 40px',
                borderRight: '0.5px solid #D0CBC3',
                borderBottom: '0.5px solid #D0CBC3',
                overflow: 'hidden',
              }}
            >
              <span
                className="ghost-num ghost-pulse"
                style={{ fontSize: 160, bottom: -24, right: -12 }}
              >
                {s.ghost}
              </span>

              <div style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 'clamp(44px, 5vw, 72px)',
                fontWeight: 700,
                color: '#E63329',
                lineHeight: 1,
                marginBottom: 16,
              }}>
                {s.num}
              </div>

              <div style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#111111',
                marginBottom: 16,
              }}>
                {s.label}
              </div>

              <div className="divider" style={{ marginBottom: 20 }} />

              <p style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 14,
                fontWeight: 400,
                color: '#7A7570',
                lineHeight: 1.7,
              }}>
                {s.text}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="about-bottom-grid"
          style={{
            marginTop: 64,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 48,
            borderTop: '0.5px solid #D0CBC3',
            paddingTop: 48,
          }}
        >
          <div>
            <p style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 18,
              fontWeight: 400,
              color: '#111111',
              lineHeight: 1.7,
            }}>
              KIKI LAND AUTO nu este doar un service auto — este partenerul tau de incredere
              pentru tot ce tine de masina ta. Echipa noastra tanara si pasionata combina
              doua decenii de experienta cu cea mai moderna tehnologie de diagnoza si reparatii.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              'Service autorizat multimarca',
              'Piese si materiale certificate',
              'Garantie pentru toate lucrarile',
              'Masina de schimb disponibila',
              'Asistenta completa dosare asigurare',
            ].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: 20, height: '0.5px', background: '#E63329', flexShrink: 0 }} />
                <span style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 13,
                  fontWeight: 500,
                  color: '#111111',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
