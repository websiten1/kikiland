import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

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

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: '#FFFFFF',
          borderBottom: scrolled ? '0.5px solid #D0CBC3' : '0.5px solid transparent',
          transition: 'border-color 300ms',
        }}
      >
        <div className="wrap px-6 md:px-12 lg:px-20">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', height: 72 }}>
            <a href="#acasa" style={{ textDecoration: 'none' }}>
              <span style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 20,
                fontWeight: 700,
                color: '#111111',
                letterSpacing: '-0.02em',
                textTransform: 'uppercase',
              }}>
                KIKI LAND AUTO
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-10">
              {links.map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#111111',
                    textDecoration: 'none',
                    position: 'relative',
                    paddingBottom: 2,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = '#E63329'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = '#111111'
                  }}
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex justify-end">
              <a href="#contact" className="btn-red" style={{ fontSize: 11 }}>
                CONTACT
              </a>
            </div>

            <div className="md:hidden flex justify-end">
              <button
                onClick={() => setOpen(!open)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 5,
                  padding: 4,
                }}
                aria-label="Menu"
              >
                <span style={{
                  display: 'block', width: 22, height: '0.5px',
                  background: '#111111',
                  transform: open ? 'rotate(45deg) translateY(4px)' : 'none',
                  transition: 'transform 200ms',
                }} />
                <span style={{
                  display: 'block', width: 22, height: '0.5px',
                  background: '#111111',
                  opacity: open ? 0 : 1,
                  transition: 'opacity 200ms',
                }} />
                <span style={{
                  display: 'block', width: 22, height: '0.5px',
                  background: '#111111',
                  transform: open ? 'rotate(-45deg) translateY(-4px)' : 'none',
                  transition: 'transform 200ms',
                }} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: 72,
              left: 0,
              right: 0,
              zIndex: 49,
              background: '#FFFFFF',
              borderBottom: '0.5px solid #D0CBC3',
              padding: '24px 24px',
            }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => setOpen(false)}
                style={{
                  display: 'block',
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 14,
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#111111',
                  textDecoration: 'none',
                  padding: '14px 0',
                  borderBottom: '0.5px solid #E8E2D9',
                }}
              >
                {l.label}
              </motion.a>
            ))}
            <div style={{ paddingTop: 20 }}>
              <a href="#contact" className="btn-red" onClick={() => setOpen(false)}>
                CONTACT
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
