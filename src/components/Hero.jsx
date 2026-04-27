import { motion } from 'framer-motion'

const fade = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, delay },
})

export default function Hero() {
  return (
    <section
      id="acasa"
      style={{
        background: '#111111',
        minHeight: '100vh',
        paddingTop: 72,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* construction lines */}
      <div className="construction-line" style={{ top: '30%', left: 0, right: 0, height: '0.5px' }} />
      <div className="construction-line" style={{ top: '60%', left: 0, right: 0, height: '0.5px' }} />
      <div className="construction-line" style={{ top: 0, bottom: 0, left: '33.333%', width: '0.5px' }} />
      <div className="construction-line" style={{ top: 0, bottom: 0, left: '66.666%', width: '0.5px' }} />

      {/* red vertical accent */}
      <div style={{
        position: 'absolute',
        top: '15%',
        left: 80,
        width: 3,
        height: '40%',
        background: '#E63329',
      }} />

      {/* ghost number */}
      <span
        className="ghost-num-light ghost-pulse"
        style={{ fontSize: 'clamp(180px, 22vw, 320px)', bottom: -40, right: -20, lineHeight: 1 }}
      >
        20
      </span>

      <div className="wrap section-pad" style={{ paddingTop: 120, minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ maxWidth: 900 }}>
          <motion.div {...fade(0.1)}>
            <span className="eyebrow" style={{ color: '#E63329', marginBottom: 40 }}>
              EXCELLENCE IN AUTOMOTIVE
            </span>
          </motion.div>

          <motion.h1
            {...fade(0.25)}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(52px, 9vw, 120px)',
              fontWeight: 700,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              letterSpacing: '-0.03em',
              lineHeight: 0.95,
              marginTop: 20,
              marginBottom: 32,
            }}
          >
            KIKI<br />LAND<br />AUTO
          </motion.h1>

          <motion.p
            {...fade(0.4)}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(16px, 2.2vw, 24px)',
              fontWeight: 300,
              color: '#C4B49A',
              marginBottom: 48,
              maxWidth: 520,
              lineHeight: 1.5,
            }}
          >
            20+ ani experienta. Tehnologie de ultima generatie. Profesionalism garantat.
          </motion.p>

          <motion.div {...fade(0.55)} style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <a href="#contact" className="btn-red">
              SOLICITA OFERTA
            </a>
            <a href="#servicii" className="btn-ghost-white">
              SERVICIILE NOASTRE
            </a>
          </motion.div>
        </div>

        {/* bottom stats strip */}
        <motion.div
          {...fade(0.7)}
          style={{
            marginTop: 100,
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            borderTop: '0.5px solid rgba(208,203,195,0.2)',
            paddingTop: 40,
          }}
        >
          {[
            { num: '20+', label: 'ANI EXPERIENTA' },
            { num: '5K+', label: 'CLIENTI SATISFACUTI' },
            { num: '6',   label: 'SERVICII SPECIALIZATE' },
          ].map((s, i) => (
            <div key={s.label} style={{
              paddingRight: 32,
              borderRight: i < 2 ? '0.5px solid rgba(208,203,195,0.2)' : 'none',
              paddingLeft: i > 0 ? 32 : 0,
            }}>
              <div style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 'clamp(28px, 4vw, 48px)',
                fontWeight: 700,
                color: '#E63329',
                lineHeight: 1,
                marginBottom: 8,
              }}>
                {s.num}
              </div>
              <div style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 9,
                fontWeight: 400,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#7A7570',
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
