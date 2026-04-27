import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const services = [
  {
    num: '01',
    title: 'MECANICA AUTO',
    short: 'MECANICA AUTO',
    desc: 'Diagnoza si reparatii complete ale sistemelor mecanice. Schimb ulei, reparatii motor si verificari preventive la standardele cele mai inalte.',
  },
  {
    num: '02',
    title: 'TINICHIGERIE',
    short: 'TINICHIGERIE',
    desc: 'Reparatii profesionale ale caroseriei cu tehnologie moderna. Indreptare, inlocuiri piese deteriorate si finisare impecabila.',
  },
  {
    num: '03',
    title: 'VOPSITORIE AUTO',
    short: 'VOPSITORIE AUTO',
    desc: 'Finisare de cea mai inalta calitate cu materiale premium si uscare in cuptor profesional. Rezultate durabile, aspect ca din fabrica.',
  },
  {
    num: '04',
    title: 'DIAGNOZA COMPUTERIZATA',
    short: 'DIAGNOZA',
    desc: 'Sisteme motor, ABS, ESP, airbag, transmisie, climatizare — diagnoza de ultima generatie pentru toate marcile si modelele.',
  },
  {
    num: '05',
    title: 'INCARCARE FREON A/C',
    short: 'FREON A/C',
    desc: 'Verificare completa a sistemului de climatizare si incarcare agent frigorific R134a / R1234yf. Clima perfecta in orice sezon.',
  },
  {
    num: '06',
    title: 'CONSULTANTA DAUNE',
    short: 'DAUNE AUTO',
    desc: 'Asistenta completa RCA/CASCO. Comunicam cu asiguratorii in locul tau. Masina de schimb disponibila si garantie pentru toate lucrarile.',
  },
]

function ServiceCard({ s, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="card"
      style={{ padding: '36px 32px 32px', display: 'flex', flexDirection: 'column' }}
    >
      <div style={{
        fontFamily: 'Space Mono, monospace',
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: '#E63329',
        marginBottom: 20,
      }}>
        {s.num} — {s.short}
      </div>

      <div className="divider" style={{ marginBottom: 24 }} />

      <h3 style={{
        fontFamily: 'Space Grotesk, sans-serif',
        fontSize: 18,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '-0.01em',
        color: '#111111',
        marginBottom: 16,
        lineHeight: 1.2,
      }}>
        {s.title}
      </h3>

      <p style={{
        fontFamily: 'Space Grotesk, sans-serif',
        fontSize: 14,
        fontWeight: 400,
        color: '#7A7570',
        lineHeight: 1.75,
        flexGrow: 1,
        marginBottom: 28,
      }}>
        {s.desc}
      </p>

      <a
        href="#contact"
        style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: 10,
          fontWeight: 400,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#E63329',
          textDecoration: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          transition: 'gap 200ms',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.textDecoration = 'underline'
          e.currentTarget.style.textUnderlineOffset = '4px'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.textDecoration = 'none'
        }}
      >
        CITESTE MAI MULT →
      </a>
    </motion.div>
  )
}

export default function Services() {
  const { ref, inView } = useInView(0.08)

  return (
    <section
      id="servicii"
      ref={ref}
      style={{ background: '#FFFFFF', position: 'relative', overflow: 'hidden' }}
      className="section-pad"
    >
      <div className="construction-line" style={{ top: '50%', left: 0, right: 0, height: '0.5px' }} />

      <div className="wrap">
        <div className="services-header-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, marginBottom: 72, alignItems: 'end' }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow" style={{ marginBottom: 20 }}>OUR SERVICES</span>
            <h2 className="section-title" style={{ color: '#111111' }}>
              SOLUTII COMPLETE<br />AUTOMOTIVE
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 16,
              color: '#7A7570',
              lineHeight: 1.7,
              paddingBottom: 4,
              paddingLeft: 40,
            }}
          >
            De la diagnoza si mecanica pana la vopsitorie si caroserie — totul sub un singur acoperis,
            cu garantia calitatii si experienta de 20+ ani.
          </motion.p>
        </div>

        <div className="services-card-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 0,
          border: '0.5px solid #D0CBC3',
        }}>
          {services.map((s, i) => (
            <div
              key={s.num}
              style={{
                borderRight: i % 3 < 2 ? '0.5px solid #D0CBC3' : 'none',
                borderBottom: i < 3 ? '0.5px solid #D0CBC3' : 'none',
              }}
            >
              <ServiceCard s={s} index={i} inView={inView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
