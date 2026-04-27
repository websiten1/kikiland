const navLinks = ['HOME', 'SERVICII', 'DESPRE', 'PROMOTII', 'PARTENERI', 'TESTIMONIALE', 'CONTACT']
const hrefs    = ['#acasa', '#servicii', '#despre', '#promotii', '#parteneri', '#testimoniale', '#contact']

const services = [
  'MECANICA AUTO',
  'TINICHIGERIE',
  'VOPSITORIE AUTO',
  'DIAGNOZA COMPUTERIZATA',
  'INCARCARE FREON A/C',
  'CONSULTANTA DAUNE',
]

export default function Footer() {
  return (
    <footer style={{ background: '#111111', position: 'relative', overflow: 'hidden' }}>
      {/* top red line */}
      <div style={{ height: 3, background: '#E63329' }} />

      {/* construction lines */}
      <div style={{
        position: 'absolute', top: 3, bottom: 0, left: '25%', width: '0.5px',
        background: 'rgba(232,226,217,0.06)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: 3, bottom: 0, left: '50%', width: '0.5px',
        background: 'rgba(232,226,217,0.06)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: 3, bottom: 0, left: '75%', width: '0.5px',
        background: 'rgba(232,226,217,0.06)', pointerEvents: 'none',
      }} />

      <div
        className="wrap footer-wrap"
        style={{ padding: '72px 80px 0' }}
      >
        <div className="footer-grid" style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: 64,
          paddingBottom: 64,
          borderBottom: '0.5px solid rgba(208,203,195,0.15)',
        }}>
          {/* brand */}
          <div>
            <a href="#acasa" style={{ textDecoration: 'none' }}>
              <div style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 22,
                fontWeight: 700,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                textTransform: 'uppercase',
                marginBottom: 20,
              }}>
                KIKI LAND AUTO
              </div>
            </a>
            <p style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 13,
              color: '#7A7570',
              lineHeight: 1.75,
              marginBottom: 32,
              maxWidth: 280,
            }}>
              Service auto multimarca de incredere in Iasi. Profesionalism, calitate
              si experienta de 20+ ani la standardele cele mai inalte.
            </p>
            <a
              href="tel:+40751600001"
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 14,
                fontWeight: 700,
                color: '#E63329',
                textDecoration: 'none',
                letterSpacing: '0.05em',
              }}
            >
              +40-751600001
            </a>
          </div>

          {/* nav */}
          <div>
            <div style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 8,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: '#E63329',
              marginBottom: 24,
            }}>
              NAVIGARE
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {navLinks.map((l, i) => (
                <a
                  key={l}
                  href={hrefs[i]}
                  style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#7A7570',
                    textDecoration: 'none',
                    transition: 'color 150ms',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#C4B49A' }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#7A7570' }}
                >
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* services */}
          <div>
            <div style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 8,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: '#E63329',
              marginBottom: 24,
            }}>
              SERVICII
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {services.map(s => (
                <a
                  key={s}
                  href="#servicii"
                  style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#7A7570',
                    textDecoration: 'none',
                    transition: 'color 150ms',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#C4B49A' }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#7A7570' }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* contact */}
          <div>
            <div style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 8,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: '#E63329',
              marginBottom: 24,
            }}>
              CONTACT
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { label: 'TEL',     val: '+40-751600001',         href: 'tel:+40751600001' },
                { label: 'EMAIL',   val: 'kikilandauto@gmail.com', href: 'mailto:kikilandauto@gmail.com' },
                { label: 'LOC',     val: 'Iasi, Romania',          href: null },
                { label: 'PROGRAM', val: 'LUN-VIN 8:30-17:00',    href: null },
                { label: 'WEB',     val: 'www.kikiland.ro',        href: 'http://www.kikiland.ro' },
              ].map(({ label, val, href }) => (
                <div key={label}>
                  <div style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 7,
                    letterSpacing: '0.2em',
                    color: '#7A7570',
                    marginBottom: 4,
                    textTransform: 'uppercase',
                  }}>
                    {label}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      style={{
                        fontFamily: 'Space Grotesk, sans-serif',
                        fontSize: 12,
                        color: '#C4B49A',
                        textDecoration: 'none',
                        transition: 'color 150ms',
                        wordBreak: 'break-all',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#FFFFFF' }}
                      onMouseLeave={e => { e.currentTarget.style.color = '#C4B49A' }}
                    >
                      {val}
                    </a>
                  ) : (
                    <span style={{
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontSize: 12,
                      color: '#C4B49A',
                    }}>
                      {val}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '24px 0',
        }}>
          <span style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 10,
            color: '#7A7570',
            letterSpacing: '0.1em',
          }}>
            &copy; {new Date().getFullYear()} KIKI LAND AUTO — IASI, ROMANIA
          </span>
          <span style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 10,
            color: '#7A7570',
            letterSpacing: '0.1em',
          }}>
            SERVICE AUTO MULTIMARCA
          </span>
        </div>
      </div>
    </footer>
  )
}
