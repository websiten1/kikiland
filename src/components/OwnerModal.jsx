import { useState, useEffect, useCallback, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const STORAGE_KEY = 'kiki_owner_popup_seen'
const TTL_MS = 24 * 60 * 60 * 1000

const pages = [
  {
    eyebrow: 'WELCOME',
    title: 'ACEASTA ESTE\nSITUL TĂU',
    hasAccentLine: true,
    content: (
      <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 16, color: '#7A7570', lineHeight: 1.75 }}>
        Salut! Acesta este noul website pentru{' '}
        <span style={{ color: '#111111', fontWeight: 600 }}>KIKI LAND AUTO</span>, creat special
        pentru a prezenta serviciile și profesionalismul companiei tale.
        <br /><br />
        Click pe săgeată pentru a vedea ce cuprinde situl.
      </p>
    ),
  },
  {
    eyebrow: "WHAT'S INSIDE",
    title: 'CE CUPRINDE\nSITUL',
    hasAccentLine: false,
    content: (
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {[
          'Hero section cu branding și CTA',
          'Secțiune "Despre noi" cu statistici cheie',
          'Showcase complet al 6 servicii principale',
          'Promoție luna curentă cu discount',
          'Parteneri asiguratori (9 companii)',
          'Testimoniale clienți și rating',
          'Secțiune contact completă cu form',
          'Footer cu informații și links',
        ].map(item => (
          <li key={item} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 13, color: '#E63329', flexShrink: 0, marginTop: 1 }}>→</span>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 14, color: '#111111', lineHeight: 1.6 }}>{item}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    eyebrow: 'IMPORTANT',
    title: 'TOTUL ESTE\nPROVIZORIU',
    hasAccentLine: true,
    content: (
      <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 15, color: '#7A7570', lineHeight: 1.75 }}>
        <p style={{ marginBottom: 16 }}>
          Versiunea curentă este un{' '}
          <span style={{ color: '#111111', fontWeight: 600 }}>template profesional gata de utilizare.</span>{' '}
          Toate textele, imaginile, culorile și structura pot fi modificate oricând.
        </p>
        <p style={{ marginBottom: 12, color: '#111111', fontWeight: 600, fontSize: 13, fontFamily: 'Space Mono, monospace', letterSpacing: '0.1em' }}>
          POȚI EDITA:
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
          {['Texte și descrieri', 'Imagini și fotografii', 'Culori și branding', 'Conținut servicii', 'Contact details', 'Orice altceva'].map(i => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <div style={{ width: 16, height: '0.5px', background: '#E63329', flexShrink: 0 }} />
              <span style={{ fontSize: 14, color: '#7A7570' }}>{i}</span>
            </div>
          ))}
        </div>
        <p style={{ color: '#111111', fontWeight: 500, fontSize: 14 }}>
          Nu e nevoie de aprobări — acest site e 100% al tău!
        </p>
      </div>
    ),
  },
  {
    eyebrow: "LET'S GO",
    title: "GATA?\nEXPLOREAZĂ!",
    hasAccentLine: false,
    content: (
      <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 15, color: '#7A7570', lineHeight: 1.75 }}>
        <p style={{ marginBottom: 16 }}>Site-ul este funcțional și gata de:</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
          {['Publicare live', 'Optimizare SEO', 'Integrare Google Analytics', 'Setup formulare de contact', 'Orice modificare pe care o vrei'].map(i => (
            <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <span style={{ fontFamily: 'Space Mono, monospace', color: '#E63329', fontSize: 13, flexShrink: 0 }}>→</span>
              <span style={{ fontSize: 14, color: '#111111' }}>{i}</span>
            </div>
          ))}
        </div>
        <p style={{ color: '#7A7570', fontSize: 14 }}>
          Scrolează jos pentru a vedea tot conținutul site-ului!
        </p>
      </div>
    ),
  },
]

function isSeen() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return false
    return Date.now() < Number(raw)
  } catch {
    return false
  }
}

function markSeen() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now() + TTL_MS))
  } catch {}
}

export default function OwnerModal() {
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState(0)
  const [pageVisible, setPageVisible] = useState(true)
  const touchStartX = useRef(null)
  const firstBtnRef = useRef(null)

  useEffect(() => {
    if (!isSeen()) {
      const t = setTimeout(() => setOpen(true), 400)
      return () => clearTimeout(t)
    }
  }, [])

  const close = useCallback(() => {
    markSeen()
    setOpen(false)
  }, [])

  const goTo = useCallback((next) => {
    if (next < 0 || next >= pages.length) return
    setPageVisible(false)
    setTimeout(() => {
      setPage(next)
      setPageVisible(true)
    }, 180)
  }, [])

  // keyboard navigation
  useEffect(() => {
    if (!open) return
    const handler = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') goTo(page + 1)
      if (e.key === 'ArrowLeft')  goTo(page - 1)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, page, close, goTo])

  // focus first button when modal opens
  useEffect(() => {
    if (open) setTimeout(() => firstBtnRef.current?.focus(), 350)
  }, [open])

  // swipe gesture
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd   = (e) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 50) goTo(page + (dx < 0 ? 1 : -1))
    touchStartX.current = null
  }

  const p = pages[page]
  const isLast = page === pages.length - 1

  if (!open) return null

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(17,17,17,0.75)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px',
        }}
        aria-hidden="true"
      >
        <motion.div
          key="modal"
          role="dialog"
          aria-modal="true"
          aria-label="Informații website KIKI LAND AUTO"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.3 }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          style={{
            background: '#FFFFFF',
            border: '0.5px solid #D0CBC3',
            width: '100%',
            maxWidth: 600,
            padding: 'clamp(28px, 5vw, 48px)',
            position: 'relative',
            borderRadius: 0,
          }}
          onClick={e => e.stopPropagation()}
        >
          {/* close button */}
          <button
            onClick={close}
            aria-label="Închide"
            style={{
              position: 'absolute', top: 20, right: 20,
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 22, color: '#111111', lineHeight: 1,
              padding: '4px 8px', transition: 'color 150ms',
              borderRadius: 0,
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#E63329' }}
            onMouseLeave={e => { e.currentTarget.style.color = '#111111' }}
          >
            ×
          </button>

          {/* page content */}
          <div
            style={{
              opacity: pageVisible ? 1 : 0,
              transition: 'opacity 180ms ease',
              minHeight: 320,
            }}
          >
            {/* accent line (page 1 & 3) */}
            {p.hasAccentLine && (
              <div style={{
                position: 'absolute', left: 0, top: 48,
                width: 3, height: 200,
                background: '#E63329',
              }} />
            )}

            {/* eyebrow */}
            <div style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 10, fontWeight: 400,
              letterSpacing: '0.22em', textTransform: 'uppercase',
              color: '#E63329',
              display: 'flex', alignItems: 'center', gap: 10,
              marginBottom: 20,
            }}>
              <div style={{ width: 20, height: 1, background: '#E63329' }} />
              {p.eyebrow}
            </div>

            {/* title */}
            <h2 style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(24px, 4vw, 32px)',
              fontWeight: 700,
              color: '#111111',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
              marginBottom: 28,
              whiteSpace: 'pre-line',
            }}>
              {p.title}
            </h2>

            {/* divider */}
            <div style={{ height: '0.5px', background: '#D0CBC3', marginBottom: 28 }} />

            {/* content */}
            {p.content}
          </div>

          {/* dots */}
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 36, marginBottom: 28 }}>
            {pages.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Pagina ${i + 1}`}
                style={{
                  width: i === page ? 24 : 8,
                  height: 8,
                  background: i === page ? '#E63329' : '#D0CBC3',
                  border: 'none', cursor: 'pointer', padding: 0,
                  transition: 'all 200ms ease', borderRadius: 0,
                }}
              />
            ))}
          </div>

          {/* navigation buttons */}
          <div style={{
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
            justifyContent: page === 0 ? 'flex-end' : 'space-between',
          }}>
            {page > 0 && (
              <button
                onClick={() => goTo(page - 1)}
                ref={firstBtnRef}
                style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 11, fontWeight: 400,
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: '#111111', background: 'transparent',
                  border: '0.5px solid #D0CBC3',
                  padding: '12px 24px', cursor: 'pointer',
                  transition: 'border-top 200ms', borderRadius: 0,
                }}
                onMouseEnter={e => { e.currentTarget.style.borderTop = '3px solid #E63329' }}
                onMouseLeave={e => { e.currentTarget.style.borderTop = '0.5px solid #D0CBC3' }}
              >
                ← ÎNAPOI
              </button>
            )}

            {!isLast ? (
              <button
                onClick={() => goTo(page + 1)}
                ref={page === 0 ? firstBtnRef : undefined}
                style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 11, fontWeight: 400,
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: '#E63329', background: 'transparent',
                  border: '0.5px solid #E63329',
                  padding: '12px 24px', cursor: 'pointer',
                  transition: 'border-top 200ms, background 200ms, color 200ms',
                  borderRadius: 0,
                  marginLeft: 'auto',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderTop = '3px solid #E63329'
                  e.currentTarget.style.background = '#E63329'
                  e.currentTarget.style.color = '#FFFFFF'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderTop = '0.5px solid #E63329'
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = '#E63329'
                }}
              >
                URMĂTORUL →
              </button>
            ) : (
              <button
                onClick={() => {
                  close()
                  setTimeout(() => {
                    document.getElementById('acasa')?.scrollIntoView({ behavior: 'smooth' })
                  }, 300)
                }}
                ref={firstBtnRef}
                style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 11, fontWeight: 700,
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: '#FFFFFF', background: '#E63329',
                  border: '0.5px solid #E63329',
                  padding: '12px 28px', cursor: 'pointer',
                  transition: 'background 200ms', borderRadius: 0,
                  marginLeft: 'auto',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#C2251B' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#E63329' }}
              >
                VEZI WEBSITUL →
              </button>
            )}
          </div>

          {/* page counter */}
          <div style={{
            position: 'absolute', bottom: 20, left: 'clamp(28px, 5vw, 48px)',
            fontFamily: 'Space Mono, monospace',
            fontSize: 9, color: '#D0CBC3', letterSpacing: '0.2em',
          }}>
            {String(page + 1).padStart(2, '0')} / {String(pages.length).padStart(2, '0')}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
