import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Swords, Shield, Target, Zap, Trophy, Flame } from 'lucide-react'
import assets from '../assets.json'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
}

export default function Kumite() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section 
      id="kumite" 
      className="section-padding relative overflow-hidden bg-primary text-white" 
      ref={ref}
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(15, 15, 15, 0.75), rgba(15, 15, 15, 0.65), rgba(15, 15, 15, 0.85)), url('/assets/kumite_sparring.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Background Overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary opacity-60 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
        >
          <h2 className="section-title text-white">
            Kumite <span className="text-accent">Sparring</span>
          </h2>
          <div className="accent-bar" />
          <p className="section-subtitle !text-white/50">
            Kumite is where technique meets instinct. Our sparring program
            develops speed, timing, and tactical intelligence in a safe,
            controlled environment.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            custom={1}
            variants={fadeInUp}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden w-full aspect-[4/3] sm:aspect-[4/3]">
              <img
                src="/assets/kumite_sparring.jpg"
                alt="Karate kumite sparring"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-full h-full rounded-2xl border-2 border-accent/20 -z-10" />
          </motion.div>

          {/* Text Side */}
          <div className="space-y-6">
            <motion.div
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={2}
              variants={fadeInUp}
            >
              <h3 className="text-2xl md:text-3xl font-[Outfit] font-bold mb-4">
                Train Like a <span className="text-secondary">Champion</span>
              </h3>
              <p className="text-white/60 leading-relaxed">
                Our kumite training is structured across three progressive
                levels, each designed to build on the previous. Students develop
                real-world application of karate technique under expert
                supervision.
              </p>
            </motion.div>

            {[
              {
                icon: Shield,
                title: 'Kihon Kumite',
                desc: 'Basic pre-arranged sparring drills to develop form, distance control, and reaction timing.',
              },
              {
                icon: Swords,
                title: 'Jiyu Kumite',
                desc: 'Free sparring with progressive contact levels. Develop strategy, speed, and adaptive technique.',
              },
              {
                icon: Flame,
                title: 'Competition Kumite',
                desc: 'Tournament-style training with WKF rules. Point-scoring tactics, footwork, and explosive entry techniques.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                custom={i + 3}
                variants={fadeInUp}
                className="glass-card-dark p-5 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="text-accent" size={22} />
                </div>
                <div>
                  <h4 className="font-[Outfit] font-bold text-lg mb-1">
                    {item.title}
                  </h4>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
