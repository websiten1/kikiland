import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Acasa', href: '#acasa' },
  { label: 'Despre Noi', href: '#despre' },
  { label: 'Servicii', href: '#servicii' },
  { label: 'Promotii', href: '#promotii' },
  { label: 'Parteneri', href: '#parteneri' },
  { label: 'Testimoniale', href: '#testimoniale' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#1a1a1a]/95 backdrop-blur-md border-b border-[#2a2a2a]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#acasa" className="flex flex-col leading-none">
              <span className="font-display text-xl font-bold tracking-widest text-white">
                KIKI LAND
              </span>
              <span className="font-mono text-xs tracking-[0.4em] uppercase" style={{ color: '#D4AF37' }}>
                AUTO
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium tracking-wider text-gray-400 hover:text-white transition-colors duration-200 relative group uppercase"
                >
                  {link.label}
                  <span
                    className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
                    style={{ background: '#D4AF37' }}
                  />
                </a>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+40751600001"
                className="flex items-center gap-2 text-sm font-medium transition-colors"
                style={{ color: '#D4AF37' }}
              >
                <Phone size={14} />
                <span className="font-mono">+40 751 600 001</span>
              </a>
              <a href="#contact" className="btn-primary text-xs">
                Solicita Oferta
              </a>
            </div>

            <button
              className="lg:hidden text-white p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Meniu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-0 right-0 z-40 bg-[#1a1a1a]/98 backdrop-blur-xl border-b border-[#2a2a2a] lg:hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-base font-medium tracking-wider text-gray-300 hover:text-white py-2 border-b border-[#2a2a2a] uppercase"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="tel:+40751600001"
                  className="flex items-center gap-2 font-mono text-sm"
                  style={{ color: '#D4AF37' }}
                >
                  <Phone size={14} />
                  +40 751 600 001
                </a>
                <a href="#contact" className="btn-primary text-center text-xs" onClick={() => setMenuOpen(false)}>
                  Solicita Oferta
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
