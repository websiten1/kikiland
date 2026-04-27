import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Phone, Mail, Clock, MapPin, Send, CheckCircle2 } from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    label: 'Telefon',
    value: '+40 751 600 001',
    href: 'tel:+40751600001',
    accent: '#0EA5E9',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'kikilandauto@gmail.com',
    href: 'mailto:kikilandauto@gmail.com',
    accent: '#D4AF37',
  },
  {
    icon: Clock,
    label: 'Program',
    value: 'Luni–Vineri: 8:30–17:00',
    href: null,
    accent: '#D4AF37',
  },
  {
    icon: MapPin,
    label: 'Locatie',
    value: 'Iasi, Romania',
    href: 'https://maps.google.com/?q=Iasi,Romania',
    accent: '#0EA5E9',
  },
]

function InputField({ label, id, type = 'text', ...props }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs text-gray-500 uppercase tracking-wider font-medium">
        {label}
      </label>
      <input
        id={id}
        type={type}
        className="w-full px-4 py-3 rounded-sm text-sm text-white placeholder-gray-600
          focus:outline-none transition-all duration-300"
        style={{
          background: '#222',
          border: '1px solid #2a2a2a',
        }}
        onFocus={e => { e.target.style.borderColor = 'rgba(212,175,55,0.5)' }}
        onBlur={e => { e.target.style.borderColor = '#2a2a2a' }}
        {...props}
      />
    </div>
  )
}

export default function Contact() {
  const { ref, inView } = useInView(0.15)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' })

  const handleChange = e => setForm(f => ({ ...f, [e.target.id]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="section-padding"
      style={{ background: '#141414' }}
    >
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12" style={{ background: '#D4AF37' }} />
            <span className="font-mono text-xs tracking-[0.4em] uppercase" style={{ color: '#D4AF37' }}>
              Vorbeste cu Noi
            </span>
            <div className="h-px w-12" style={{ background: '#D4AF37' }} />
          </div>

          <h2 className="section-title text-white mb-4">
            Contacteaza-ne <span className="gold-gradient">Astazi</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Iti raspundem rapid si iti facem o programare la cea mai convenabila ora.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3 className="font-display font-semibold text-2xl text-white mb-8">
              Informatii de Contact
            </h3>

            <div className="space-y-6 mb-12">
              {contactInfo.map(({ icon: Icon, label, value, href, accent }) => (
                <div key={label} className="flex items-center gap-5">
                  <div
                    className="w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0"
                    style={{ background: accent + '15' }}
                  >
                    <Icon size={20} style={{ color: accent }} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wider mb-1">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="text-gray-200 hover:text-white transition-colors font-medium"
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-gray-200 font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="rounded-sm p-6"
              style={{ background: 'rgba(212,175,55,0.05)', border: '1px solid rgba(212,175,55,0.2)' }}
            >
              <p className="text-sm text-gray-400 leading-relaxed">
                <span style={{ color: '#D4AF37' }} className="font-semibold">Programarile urgente</span> se pot face
                telefonic direct. Pentru lucrari complexe, recomandam o vizita de evaluare gratuita la sediul nostru
                din Iasi.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-dark rounded-sm p-12 text-center flex flex-col items-center gap-6"
              >
                <CheckCircle2 size={64} style={{ color: '#D4AF37' }} />
                <div>
                  <h3 className="font-display text-2xl text-white mb-2">Mesaj trimis!</h3>
                  <p className="text-gray-500">Te vom contacta in cel mai scurt timp posibil.</p>
                </div>
                <button
                  onClick={() => setSent(false)}
                  className="btn-outline text-xs"
                >
                  Trimite alt mesaj
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="card-dark rounded-sm p-8 space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <InputField
                    label="Nume Complet"
                    id="name"
                    placeholder="Ion Popescu"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                  <InputField
                    label="Telefon"
                    id="phone"
                    type="tel"
                    placeholder="+40 7xx xxx xxx"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <InputField
                  label="Email"
                  id="email"
                  type="email"
                  placeholder="email@exemplu.ro"
                  value={form.email}
                  onChange={handleChange}
                />

                <div className="flex flex-col gap-2">
                  <label htmlFor="service" className="text-xs text-gray-500 uppercase tracking-wider font-medium">
                    Serviciu Dorit
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-sm text-sm text-white
                      focus:outline-none transition-all duration-300"
                    style={{
                      background: '#222',
                      border: '1px solid #2a2a2a',
                    }}
                    onFocus={e => { e.target.style.borderColor = 'rgba(212,175,55,0.5)' }}
                    onBlur={e => { e.target.style.borderColor = '#2a2a2a' }}
                  >
                    <option value="">Selecteaza un serviciu</option>
                    <option>Mecanica Auto</option>
                    <option>Tinichigerie</option>
                    <option>Vopsitorie Auto</option>
                    <option>Diagnoza Computerizata</option>
                    <option>Incarcare Freon A/C</option>
                    <option>Consultanta Daune Auto</option>
                    <option>Alta solicitare</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs text-gray-500 uppercase tracking-wider font-medium">
                    Mesaj
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Descrie problema sau intrebarea ta..."
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-sm text-sm text-white placeholder-gray-600
                      focus:outline-none transition-all duration-300 resize-none"
                    style={{
                      background: '#222',
                      border: '1px solid #2a2a2a',
                    }}
                    onFocus={e => { e.target.style.borderColor = 'rgba(212,175,55,0.5)' }}
                    onBlur={e => { e.target.style.borderColor = '#2a2a2a' }}
                  />
                </div>

                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  <Send size={16} />
                  Trimite Mesajul
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
