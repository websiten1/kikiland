import { motion } from 'framer-motion'

const fade = (delay = 0, duration = 0.5) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration, delay },
})

export default function Hero() {
  return (
    <section id="acasa" className="hero-section">
      <span className="hero-ghost ghost-num-light ghost-pulse">20</span>

      <div className="hero-inner">
        <div className="hero-content">
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'var(--line-h)', opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hero-line"
          />

          <div className="hero-text">
            <motion.p {...fade(0.1, 0.4)} className="hero-eyebrow">
              <span className="eyebrow-dash" />
              EXCELLENCE IN AUTOMOTIVE
            </motion.p>

            <motion.h1 {...fade(0.2, 0.5)} className="hero-headline">
              KIKI<br />LAND<br />AUTO
            </motion.h1>

            <motion.p {...fade(0.35, 0.5)} className="hero-sub">
              20+ ani experiență. Tehnologie de ultimă generație. Profesionalism garantat.
            </motion.p>

            <motion.div {...fade(0.5, 0.4)} className="hero-btns">
              <a href="#contact" className="hero-btn-primary">
                SOLICITĂ OFERTĂ
              </a>
              <a href="#servicii" className="hero-btn-ghost">
                SERVICIILE NOASTRE
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="hero-stats"
        >
          {[
            { num: '20+', label: 'ANI EXPERIENȚĂ' },
            { num: '5K+', label: 'CLIENȚI' },
            { num: '6',   label: 'SERVICII' },
          ].map((s, i) => (
            <div key={s.label} className={`hero-stat ${i < 2 ? 'hero-stat-border' : ''}`}>
              <div className="hero-stat-num">{s.num}</div>
              <div className="hero-stat-label">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
