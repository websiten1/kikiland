import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const partners = [
  { name: 'Axeria', subtitle: 'Iași' },
  { name: 'Grawe', subtitle: '' },
  { name: 'Allianz', subtitle: '' },
  { name: 'Groupama', subtitle: '' },
  { name: 'RCA', subtitle: '' },
  { name: 'Asirom', subtitle: 'Vienna Insurance Group' },
  { name: 'Generali', subtitle: '' },
  { name: 'Omniasig', subtitle: 'Vienna Insurance Group' },
  { name: 'Hellas Direct', subtitle: '' },
]

function PartnerLogo({ partner, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group flex flex-col items-center justify-center p-6 rounded-sm cursor-default
        transition-all duration-300 hover:-translate-y-1"
      style={{
        background: 'rgba(42,42,42,0.5)',
        border: '1px solid rgba(42,42,42,1)',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,175,55,0.4)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(42,42,42,1)' }}
    >
      <span
        className="font-display font-semibold text-lg text-gray-400 group-hover:text-white
          transition-colors duration-300 text-center"
      >
        {partner.name}
      </span>
      {partner.subtitle && (
        <span className="text-xs text-gray-600 mt-1 text-center">{partner.subtitle}</span>
      )}
    </motion.div>
  )
}

export default function Partners() {
  const { ref, inView } = useInView(0.2)

  return (
    <section
      id="parteneri"
      ref={ref}
      className="section-padding"
      style={{ background: '#141414' }}
    >
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12" style={{ background: '#D4AF37' }} />
            <span className="font-mono text-xs tracking-[0.4em] uppercase" style={{ color: '#D4AF37' }}>
              Colaborari
            </span>
            <div className="h-px w-12" style={{ background: '#D4AF37' }} />
          </div>

          <h2 className="section-title text-white mb-4">
            Parteneri de <span className="gold-gradient">Incredere</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Colaboram cu cele mai importante companii de asigurari din Romania pentru a-ti oferi cele mai bune conditii.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {partners.map((partner, i) => (
            <PartnerLogo key={partner.name} partner={partner} index={i} inView={inView} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center text-gray-600 text-sm mt-10"
        >
          Lucram direct cu asiguratorii — tu nu trebuie sa te ocupi de birocratie.
        </motion.p>
      </div>
    </section>
  )
}
