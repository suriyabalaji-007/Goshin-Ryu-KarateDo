import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Instagram, Facebook, Award } from 'lucide-react'
import assets from '../assets.json'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
}

const instructors = assets.instructors

export default function Instructors() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="instructors" className="section-padding bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
        >
          <h2 className="section-title text-primary">
            Our <span className="text-accent">Instructors</span>
          </h2>
          <div className="accent-bar" />
          <p className="section-subtitle">
            Learn from world-class senseis with decades of competitive and
            teaching experience across multiple disciplines of karate.
          </p>
        </motion.div>

        {[
          { title: "International", subtitle: "Instructors", data: instructors.filter(i => i.region === 'International') },
          { title: "India", subtitle: "Instructors", data: instructors.filter(i => i.region === 'India') }
        ].map((section, sectionIdx) => (
          <div key={section.title} className={sectionIdx > 0 ? "mt-20" : "mt-12"}>
            <motion.div
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              variants={fadeInUp}
              className="mb-8 flex items-center gap-4"
            >
              <h3 className="text-3xl font-[Outfit] font-bold text-primary">
                {section.title} <span className="text-secondary">{section.subtitle}</span>
              </h3>
              <div className="h-[2px] flex-1 bg-gradient-to-r from-accent/50 to-transparent" />
            </motion.div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {section.data.map((inst, i) => (
                <motion.div
                  key={inst.name}
                  initial="hidden"
                  animate={isInView ? 'visible' : 'hidden'}
                  custom={i + 1}
                  variants={fadeInUp}
                  className="glass-card overflow-hidden group"
                >
                  <div className="relative h-64 overflow-hidden bg-gray-100">
                    <img
                      src={inst.image}
                      alt={inst.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    {/* Social overlay */}
                    <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                      <a href={inst.instagram} className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-accent transition-colors">
                        <Instagram size={16} />
                      </a>
                      <a href={inst.facebook} className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-accent transition-colors">
                        <Facebook size={16} />
                      </a>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-[Outfit] font-bold text-lg text-primary">
                      {inst.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1.5 mb-3">
                      <Award size={14} className="text-secondary" />
                      <span className="text-sm text-secondary font-medium">
                        {inst.belt}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted">
                      <span>{inst.exp} experience</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-accent/10 text-accent text-xs font-medium">
                        {inst.specialization}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
