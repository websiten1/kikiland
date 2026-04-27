import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import {
  Wrench, Car, Paintbrush2, Cpu, Wind, FileText, ArrowRight
} from 'lucide-react'

const services = [
  {
    icon: Wrench,
    title: 'Mecanica Auto',
    description: 'Diagnoza si reparatii complete ale sistemelor mecanice. Schimb ulei, reparatii motor, verificari preventive si intretinere periodica.',
    features: ['Schimb ulei si filtre', 'Reparatii motor', 'Sistem de franare', 'Verificari preventive'],
    accent: '#0EA5E9',
  },
  {
    icon: Car,
    title: 'Tinichigerie',
    description: 'Reparatii profesionale ale caroseriei cu tehnologie moderna. Indreptare, inlocuiri piese deteriorate si finisare impecabila.',
    features: ['Reparatii caroserie', 'Inlocuiri piese', 'Indreptare la rece', 'Finisare premium'],
    accent: '#D4AF37',
  },
  {
    icon: Paintbrush2,
    title: 'Vopsitorie Auto',
    description: 'Vopsitorie de inalta calitate cu materiale premium si uscare in cuptor profesional. Rezultate durabile si cu aspect ca din fabrica.',
    features: ['Materiale premium', 'Uscare in cuptor', 'Potrivire culori exacta', 'Lustruire finala'],
    accent: '#D4AF37',
  },
  {
    icon: Cpu,
    title: 'Diagnoza Computerizata',
    description: 'Diagnoza de ultima generatie pentru toate marcile si modelele. Motor, transmisie, ABS, ESP, airbag, climatizare — totul sub control.',
    features: ['Motor si transmisie', 'Sisteme ABS / ESP', 'Airbag si siguranta', 'Climatizare'],
    accent: '#0EA5E9',
  },
  {
    icon: Wind,
    title: 'Incarcare Freon A/C',
    description: 'Verificare completa a sistemului de climatizare si incarcare agent frigorific R134a sau R1234yf. Clima perfecta in orice sezon.',
    features: ['Verificare sistem A/C', 'Agent R134a / R1234yf', 'Diagnosticare completa', 'Curatare filtre'],
    accent: '#0EA5E9',
  },
  {
    icon: FileText,
    title: 'Consultanta Daune Auto',
    description: 'Asistenta completa pentru dosarele RCA si CASCO. Comunicam cu asiguratorii in locul tau si iti punem la dispozitie masina de schimb.',
    features: ['Dosare RCA / CASCO', 'Masina de schimb', 'Comunicare asigurator', 'Garantie lucrari'],
    accent: '#D4AF37',
  },
]

function ServiceCard({ service, index, inView }) {
  const Icon = service.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="card-dark rounded-sm p-8 group cursor-default flex flex-col relative overflow-hidden
        hover:-translate-y-2 transition-all duration-400 border border-transparent hover:border-opacity-40"
      style={{
        '--hover-color': service.accent,
        borderColor: 'rgba(42,42,42,1)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = service.accent + '40'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(42,42,42,1)'
      }}
    >
      <div
        className="absolute top-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
        style={{ background: service.accent }}
      />

      <div
        className="w-12 h-12 rounded-sm flex items-center justify-center mb-6 transition-all duration-300"
        style={{ background: service.accent + '15' }}
      >
        <Icon size={22} style={{ color: service.accent }} />
      </div>

      <h3 className="font-display font-semibold text-xl text-white mb-3">
        {service.title}
      </h3>

      <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1">
        {service.description}
      </p>

      <ul className="space-y-2 mb-6">
        {service.features.map(f => (
          <li key={f} className="flex items-center gap-2 text-xs text-gray-400">
            <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: service.accent }} />
            {f}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase group-hover:gap-3 transition-all duration-300"
        style={{ color: service.accent }}
      >
        Afla mai mult
        <ArrowRight size={14} />
      </div>
    </motion.div>
  )
}

export default function Services() {
  const { ref, inView } = useInView(0.1)

  return (
    <section
      id="servicii"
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
              Ce Facem
            </span>
            <div className="h-px w-12" style={{ background: '#D4AF37' }} />
          </div>

          <h2 className="section-title text-white mb-4">
            Serviciile <span className="gold-gradient">Noastre</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Solutii complete pentru masina ta — de la diagnoza si mecanica pana la vopsitorie si caroserie.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
