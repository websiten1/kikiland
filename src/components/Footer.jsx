import { motion } from 'framer-motion'
import { Phone, Mail, Clock, MapPin, ExternalLink } from 'lucide-react'

const quickLinks = [
  { label: 'Acasa', href: '#acasa' },
  { label: 'Despre Noi', href: '#despre' },
  { label: 'Servicii', href: '#servicii' },
  { label: 'Promotii', href: '#promotii' },
  { label: 'Parteneri', href: '#parteneri' },
  { label: 'Contact', href: '#contact' },
]

const services = [
  'Mecanica Auto',
  'Tinichigerie',
  'Vopsitorie Auto',
  'Diagnoza Computerizata',
  'Incarcare Freon A/C',
  'Consultanta Daune',
]

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: '#0d0d0d', borderTop: '1px solid #1e1e1e' }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          <div className="lg:col-span-1">
            <div className="mb-6">
              <span className="font-display text-2xl font-bold text-white tracking-widest block">
                KIKI LAND
              </span>
              <span className="font-mono text-xs tracking-[0.5em] uppercase" style={{ color: '#D4AF37' }}>
                AUTO
              </span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Service auto multimarca de incredere in Iasi. Profesionalism, calitate si experienta de 20+ ani.
            </p>
            <a
              href="tel:+40751600001"
              className="inline-flex items-center gap-2 font-mono text-sm font-medium transition-colors"
              style={{ color: '#D4AF37' }}
            >
              <Phone size={14} />
              +40 751 600 001
            </a>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-6">
              Navigare Rapida
            </h4>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-white text-sm transition-colors duration-200
                      flex items-center gap-2 group"
                  >
                    <div
                      className="w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: '#D4AF37' }}
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-6">
              Servicii
            </h4>
            <ul className="space-y-3">
              {services.map(s => (
                <li key={s}>
                  <a
                    href="#servicii"
                    className="text-gray-600 hover:text-white text-sm transition-colors duration-200
                      flex items-center gap-2 group"
                  >
                    <div
                      className="w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: '#0EA5E9' }}
                    />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={14} className="mt-0.5 flex-shrink-0" style={{ color: '#0EA5E9' }} />
                <div>
                  <a href="tel:+40751600001" className="text-gray-400 hover:text-white text-sm transition-colors">
                    +40 751 600 001
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={14} className="mt-0.5 flex-shrink-0" style={{ color: '#D4AF37' }} />
                <a
                  href="mailto:kikilandauto@gmail.com"
                  className="text-gray-400 hover:text-white text-sm transition-colors break-all"
                >
                  kikilandauto@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={14} className="mt-0.5 flex-shrink-0" style={{ color: '#D4AF37' }} />
                <div>
                  <p className="text-gray-400 text-sm">Luni–Vineri</p>
                  <p className="text-gray-500 text-xs">8:30 – 17:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={14} className="mt-0.5 flex-shrink-0" style={{ color: '#0EA5E9' }} />
                <p className="text-gray-400 text-sm">Iasi, Romania</p>
              </li>
            </ul>

            <a
              href="http://www.kikiland.ro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 text-sm transition-colors"
              style={{ color: '#0EA5E9' }}
            >
              <ExternalLink size={13} />
              www.kikiland.ro
            </a>
          </div>
        </div>

        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid #1e1e1e' }}
        >
          <p className="text-gray-700 text-xs">
            &copy; {new Date().getFullYear()} KIKI LAND AUTO. Toate drepturile rezervate.
          </p>
          <p className="text-gray-700 text-xs">
            Service auto multimarca — Iasi, Romania
          </p>
        </div>
      </div>
    </footer>
  )
}
