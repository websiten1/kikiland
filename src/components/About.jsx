import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { CheckCircle2 } from 'lucide-react'

const values = [
  {
    title: 'Calitate',
    description: 'Folosim numai piese si materiale de cea mai buna calitate, certificate si garantate. Fiecare reparatie este executata la standarde premium.',
    icon: '01',
  },
  {
    title: 'Rapiditate',
    description: 'Intelegem cat de importanta este masina ta. Oferim termene realiste si le respectam, fara compromisuri la calitate.',
    icon: '02',
  },
  {
    title: 'Profesionalism',
    description: 'Echipa noastra tanara si dinamica combina experienta de 20+ ani cu cele mai noi tehnologii si tehnici din domeniu.',
    icon: '03',
  },
]

const highlights = [
  'Service autorizat multimarca',
  'Echipamente de diagnoza de ultima generatie',
  'Materiale si piese certificate',
  'Garantie pentru toate lucrarile',
  'Masina de schimb disponibila',
  'Asistenta cu dosarele de asigurare',
]

export default function About() {
  const { ref, inView } = useInView(0.15)

  return (
    <section id="despre" className="section-padding mesh-bg" ref={ref}>
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12" style={{ background: '#D4AF37' }} />
              <span className="font-mono text-xs tracking-[0.4em] uppercase" style={{ color: '#D4AF37' }}>
                Despre Noi
              </span>
            </div>

            <h2 className="section-title text-white mb-6">
              Nu doar un{' '}
              <span className="gold-gradient">service</span>
              {' '}—<br />o garantie a calitatii
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6 text-lg">
              KIKI LAND AUTO este mai mult decat un service auto. Suntem partenerii tai de incredere pentru
              tot ce tine de masina ta. Cu <span style={{ color: '#D4AF37' }} className="font-semibold">peste 20 de ani de experienta</span> in domeniu
              si o echipa tanara si pasionata, oferim servicii la standarde europene chiar in inima Iasului.
            </p>

            <p className="text-gray-500 leading-relaxed mb-10">
              Fiecare masina care intra in service-ul nostru beneficiaza de atentia unui specialist dedicat,
              echipamente de ultima generatie si materiale de calitate superioara. Rezultatul? O masina ca noua
              si un client multumit.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 size={16} style={{ color: '#D4AF37' }} className="flex-shrink-0" />
                  <span className="text-sm text-gray-300">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
                className="card-dark rounded-sm p-8 group hover:border-[#D4AF37]/40 transition-all duration-300 hover:-translate-y-1"
                style={{ borderColor: 'rgba(212,175,55,0.1)' }}
              >
                <div className="flex items-start gap-6">
                  <span
                    className="font-display font-bold text-5xl leading-none transition-colors duration-300"
                    style={{ color: 'rgba(212,175,55,0.2)' }}
                  >
                    {value.icon}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-xl text-white mb-3 group-hover:text-yellow-400 transition-colors"
                      style={{ '--tw-text-opacity': 1 }}
                    >
                      {value.title}
                    </h3>
                    <p className="text-gray-500 leading-relaxed text-sm">{value.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
