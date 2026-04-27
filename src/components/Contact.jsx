import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const info = [
  { label: 'TELEFON',  value: '+40-751600001',        href: 'tel:+40751600001' },
  { label: 'EMAIL',    value: 'kikilandauto@gmail.com', href: 'mailto:kikilandauto@gmail.com' },
  { label: 'LOCATIE',  value: 'Iasi, Romania',          href: null },
  { label: 'PROGRAM',  value: 'LUN-VIN 8:30-17:00',    href: null },
]

function Field({ label, id, type = 'text', as = 'input', options, ...rest }) {
  const shared = {
    id,
    style: {
      width: '100%',
      padding: '14px 16px',
      background: '#FFFFFF',
      border: '0.5px solid #D0CBC3',
      fontFamily: 'Space Grotesk, sans-serif',
      fontSize: 14,
      color: '#111111',
      outline: 'none',
      transition: 'border-top 150ms',
      display: 'block',
      resize: 'none',
      appearance: 'none',
    },
    onFocus: e => { e.target.style.borderTop = '2px solid #E63329' },
    onBlur:  e => { e.target.style.borderTop = '0.5px solid #D0CBC3' },
    ...rest,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <label
        htmlFor={id}
        style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: 8,
          fontWeight: 400,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: '#E63329',
        }}
      >
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea {...shared} rows={5} />
      ) : as === 'select' ? (
        <select {...shared}>
          <option value="">Selecteaza...</option>
          {options.map(o => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} {...shared} />
      )}
    </div>
  )
}

export default function Contact() {
  const { ref, inView } = useInView(0.12)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })

  const ch = e => setForm(f => ({ ...f, [e.target.id]: e.target.value }))
  const submit = e => { e.preventDefault(); setSent(true) }

  return (
    <section
      id="contact"
      ref={ref}
      style={{ background: '#FFFFFF', position: 'relative', overflow: 'hidden' }}
      className="section-pad"
    >
      <div className="construction-line" style={{ top: '40%', left: 0, right: 0, height: '0.5px' }} />
      <div className="construction-line" style={{ top: 0, bottom: 0, left: '50%', width: '0.5px' }} />

      <div className="wrap">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 72 }}
        >
          <span className="eyebrow" style={{ marginBottom: 20 }}>GET IN TOUCH</span>
          <h2 className="section-title" style={{ color: '#111111' }}>
            CONTACTEAZA-NE
          </h2>
        </motion.div>

        <div className="contact-main-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
          {/* left — info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="contact-left-pad"
            style={{ paddingRight: 80, borderRight: '0.5px solid #D0CBC3' }}
          >
            <div className="contact-info-grid" style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              borderTop: '0.5px solid #D0CBC3',
              borderLeft: '0.5px solid #D0CBC3',
              marginBottom: 56,
            }}>
              {info.map(({ label, value, href }, i) => (
                <div
                  key={label}
                  style={{
                    padding: '28px 24px',
                    borderRight: '0.5px solid #D0CBC3',
                    borderBottom: '0.5px solid #D0CBC3',
                  }}
                >
                  <div style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 8,
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: '#E63329',
                    marginBottom: 10,
                  }}>
                    {label}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      style={{
                        fontFamily: 'Space Grotesk, sans-serif',
                        fontSize: i === 0 ? 16 : 13,
                        fontWeight: i === 0 ? 600 : 400,
                        color: '#111111',
                        textDecoration: 'none',
                        wordBreak: 'break-all',
                        transition: 'color 150ms',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#E63329' }}
                      onMouseLeave={e => { e.currentTarget.style.color = '#111111' }}
                    >
                      {value}
                    </a>
                  ) : (
                    <span style={{
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontSize: 13,
                      fontWeight: 400,
                      color: '#111111',
                    }}>
                      {value}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div style={{
              padding: '28px 24px',
              background: '#F5F2EE',
              border: '0.5px solid #D0CBC3',
              borderLeft: '3px solid #E63329',
            }}>
              <div style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 8,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: '#E63329',
                marginBottom: 12,
              }}>
                NOTA
              </div>
              <p style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 13,
                color: '#7A7570',
                lineHeight: 1.7,
              }}>
                Programarile urgente se fac telefonic. Pentru lucrari complexe
                recomandam o vizita de evaluare gratuita la sediul nostru din Iasi.
              </p>
            </div>
          </motion.div>

          {/* right — form */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="contact-right-pad"
            style={{ paddingLeft: 80 }}
          >
            {sent ? (
              <div style={{
                border: '0.5px solid #D0CBC3',
                borderTop: '3px solid #E63329',
                padding: '64px 40px',
                textAlign: 'center',
              }}>
                <div style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 11,
                  letterSpacing: '0.2em',
                  color: '#E63329',
                  marginBottom: 20,
                  textTransform: 'uppercase',
                }}>
                  MESAJ TRIMIS
                </div>
                <p style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 16,
                  color: '#7A7570',
                  marginBottom: 32,
                  lineHeight: 1.6,
                }}>
                  Iti multumim. Te vom contacta in cel mai scurt timp.
                </p>
                <button onClick={() => setSent(false)} className="btn-ghost">
                  TRIMITE ALT MESAJ
                </button>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <Field
                    label="NUME COMPLET"
                    id="name"
                    placeholder="Ion Popescu"
                    value={form.name}
                    onChange={ch}
                    required
                  />
                  <Field
                    label="TELEFON"
                    id="phone"
                    type="tel"
                    placeholder="+40 7xx xxx xxx"
                    value={form.phone}
                    onChange={ch}
                    required
                  />
                </div>

                <Field
                  label="EMAIL"
                  id="email"
                  type="email"
                  placeholder="email@exemplu.ro"
                  value={form.email}
                  onChange={ch}
                />

                <Field
                  label="SERVICIU DORIT"
                  id="service"
                  as="select"
                  value={form.service}
                  onChange={ch}
                  options={[
                    'Mecanica Auto',
                    'Tinichigerie',
                    'Vopsitorie Auto',
                    'Diagnoza Computerizata',
                    'Incarcare Freon A/C',
                    'Consultanta Daune Auto',
                    'Alta solicitare',
                  ]}
                />

                <Field
                  label="MESAJ"
                  id="message"
                  as="textarea"
                  placeholder="Descrie problema sau solicitarea ta..."
                  value={form.message}
                  onChange={ch}
                />

                <button type="submit" className="btn-red" style={{ alignSelf: 'flex-start' }}>
                  TRIMITE MESAJ →
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
