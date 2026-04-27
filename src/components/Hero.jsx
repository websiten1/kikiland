import { motion } from 'framer-motion'

const fade = (delay = 0, duration = 0.5) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration, delay },
})

export default function Hero() {
  return (
    <section
      id="acasa"
      style={{
        background: '#111111',
        minHeight: '100vh',
        paddingTop: 72,
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* ghost number — absolute, no construction lines */}
      <span
        className="ghost-num-light ghost-pulse"
        style={{
          fontSize: 'clamp(160px, 22vw, 300px)',
          bottom: -30,
          right: -10,
          lineHeight: 1,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        20
      </span>

      <div
        style={{
          width: '100%',
          maxWidth: 1280,
          margin: '0 auto',
          padding: 'clamp(40px, 6vw, 80px) clamp(20px, 4vw, 60px)',
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(24px, 4vw, 60px)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* decorative red line */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'clamp(160px, 25vw, 380px)', opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{
            width: 3,
            background: '#E63329',
            flexShrink: 0,
            alignSelf: 'center',
          }}
        />

        {/* content */}
        <div style={{ flex: 1, maxWidth: 700 }}>
          <motion.div {...fade(0.1, 0.4)}>
            <span style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 'clamp(8px, 1.5vw, 10px)',
              fontWeight: 400,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#E63329',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 'clamp(16px, 2.5vw, 28px)',
            }}>
              <span style={{ display: 'block', width: 20, height: 1, background: '#E63329', flexShrink: 0 }} />
              EXCELLENCE IN AUTOMOTIVE
            </span>
          </motion.div>

          <motion.h1
            {...fade(0.2, 0.5)}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(40px, 8.5vw, 100px)',
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1.0,
              letterSpacing: '-0.03em',
              textTransform: 'uppercase',
              marginBottom: 'clamp(20px, 3vw, 36px)',
              wordBreak: 'break-word',
            }}
          >
            KIKI<br />LAND<br />AUTO
          </motion.h1>

          <motion.p
            {...fade(0.35, 0.5)}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(14px, 1.8vw, 20px)',
              fontWeight: 300,
              color: '#C4B49A',
              lineHeight: 1.6,
              marginBottom: 'clamp(32px, 5vw, 52px)',
              maxWidth: 480,
            }}
          >
            20+ ani experiență. Tehnologie de ultimă generație. Profesionalism garantat.
          </motion.p>

          <motion.div
            {...fade(0.5, 0.4)}
            style={{
              display: 'flex',
              gap: 'clamp(10px, 2vw, 16px)',
              flexWrap: 'wrap',
            }}
          >
            <a
              href="#contact"
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 'clamp(10px, 1.2vw, 12px)',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                background: '#E63329',
                color: '#FFFFFF',
                border: '0.5px solid #E63329',
                padding: 'clamp(12px, 1.5vw, 16px) clamp(20px, 3vw, 32px)',
                textDecoration: 'none',
                display: 'inline-block',
                cursor: 'pointer',
                transition: 'background 200ms, color 200ms',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#FFFFFF'
                e.currentTarget.style.color = '#E63329'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#E63329'
                e.currentTarget.style.color = '#FFFFFF'
              }}
            >
              SOLICITĂ OFERTĂ
            </a>

            <a
              href="#servicii"
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 'clamp(10px, 1.2vw, 12px)',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                background: 'transparent',
                color: '#FFFFFF',
                border: '0.5px solid #D0CBC3',
                padding: 'clamp(12px, 1.5vw, 16px) clamp(20px, 3vw, 32px)',
                textDecoration: 'none',
                display: 'inline-block',
                cursor: 'pointer',
                transition: 'border-color 200ms, border-top-width 200ms',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#E63329'
                e.currentTarget.style.borderTop = '3px solid #E63329'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#D0CBC3'
                e.currentTarget.style.borderTop = '0.5px solid #D0CBC3'
              }}
            >
              SERVICIILE NOASTRE
            </a>
          </motion.div>
        </div>
      </div>

      {/* bottom stats strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          borderTop: '0.5px solid rgba(208,203,195,0.15)',
          display: 'flex',
          zIndex: 1,
        }}
      >
        {[
          { num: '20+', label: 'ANI EXPERIENTA' },
          { num: '5K+', label: 'CLIENTI SATISFACUTI' },
          { num: '6',   label: 'SERVICII SPECIALIZATE' },
        ].map((s, i) => (
          <div
            key={s.label}
            style={{
              flex: 1,
              padding: 'clamp(16px, 2.5vw, 28px) clamp(16px, 3vw, 40px)',
              borderRight: i < 2 ? '0.5px solid rgba(208,203,195,0.15)' : 'none',
            }}
          >
            <div style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 'clamp(22px, 3.5vw, 40px)',
              fontWeight: 700,
              color: '#E63329',
              lineHeight: 1,
              marginBottom: 6,
            }}>
              {s.num}
            </div>
            <div style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 'clamp(7px, 1vw, 9px)',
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
    </section>
  )
}
