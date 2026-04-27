import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const links = [
  { label: 'HOME',     href: '#acasa' },
  { label: 'SERVICII', href: '#servicii' },
  { label: 'DESPRE',   href: '#despre' },
  { label: 'CONTACT',  href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="nav-header"
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 100,
          background: '#FFFFFF',
          borderBottom: scrolled ? '0.5px solid #D0CBC3' : '0.5px solid transparent',
          transition: 'border-color 300ms',
        }}
      >
        <div className="nav-inner">
          <a href="#acasa" className="nav-logo" onClick={() => setOpen(false)}>
            KIKI LAND AUTO
          </a>

          <nav className="nav-links">
            {links.map(l => (
              <a key={l.href} href={l.href} className="nav-link">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a href="#contact" className="nav-cta btn-red">
              CONTACT
            </a>
          </div>

          <button
            className="nav-burger"
            onClick={() => setOpen(v => !v)}
            aria-label={open ? 'Închide meniu' : 'Deschide meniu'}
            aria-expanded={open}
          >
            <span className={`burger-line ${open ? 'burger-top-open' : ''}`} />
            <span className={`burger-line ${open ? 'burger-mid-open' : ''}`} />
            <span className={`burger-line ${open ? 'burger-bot-open' : ''}`} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mobile-menu"
          >
            <div className="mobile-menu-inner">
              <div className="mobile-menu-top">
                <span className="nav-logo" style={{ color: '#FFFFFF' }}>KIKI LAND AUTO</span>
                <button
                  className="mobile-close"
                  onClick={() => setOpen(false)}
                  aria-label="Închide"
                >
                  ×
                </button>
              </div>

              <nav className="mobile-nav">
                {links.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    className="mobile-nav-link"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.2 }}
                    onClick={() => setOpen(false)}
                  >
                    <span className="mobile-nav-num">0{i + 1}</span>
                    {l.label}
                  </motion.a>
                ))}
              </nav>

              <div className="mobile-menu-footer">
                <a href="#contact" className="btn-red" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setOpen(false)}>
                  SOLICITĂ OFERTĂ
                </a>
                <div className="mobile-contact-info">
                  <a href="tel:+40751600001" className="mobile-tel">+40-751600001</a>
                  <span className="mobile-hours">LUN-VIN 8:30–17:00</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
