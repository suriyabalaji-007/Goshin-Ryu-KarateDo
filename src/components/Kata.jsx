import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { BookOpen, Zap, Crown } from 'lucide-react'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
}

const kataLevels = [
  {
    icon: BookOpen,
    level: 'Beginner',
    belt: 'White – Yellow',
    color: '#4ade80',
    katas: ['Taikyoku Shodan', 'Heian Shodan', 'Heian Nidan', 'Heian Sandan'],
    description:
      'Foundation forms that teach basic stances, blocks, punches, and transitions. Essential building blocks for all advanced techniques.',
  },
  {
    icon: Zap,
    level: 'Intermediate',
    belt: 'Green – Blue',
    color: '#3b82f6',
    katas: ['Heian Yondan', 'Heian Godan', 'Tekki Shodan', 'Bassai Dai', 'Jion', 'Empi'],
    description:
      'Complex combinations incorporating kicks, advanced stances, and dynamic transitions that develop timing and power.',
  },
  {
    icon: Crown,
    level: 'Advanced',
    belt: 'Brown – Black',
    color: '#d4af37',
    katas: ['Kanku Dai', 'Gankaku', 'Unsu', 'Gojushiho-Dai', 'Sochin'],
    description:
      'Master-level forms requiring exceptional technique, speed, and understanding of bunkai (application) in combat scenarios.',
  },
]

export default function Kata() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="kata" className="section-padding bg-light" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
        >
          <h2 className="section-title text-primary">
            Kata <span className="text-accent">Training</span>
          </h2>
          <div className="accent-bar" />
          <p className="section-subtitle">
            Kata is the soul of karate — structured forms that encode centuries
            of combat wisdom. Master the patterns, master yourself.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {kataLevels.map((kata, i) => (
            <motion.div
              key={kata.level}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={i + 1}
              variants={fadeInUp}
              className="glass-card p-8 relative overflow-hidden group"
            >
              {/* Color accent top bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                style={{ background: kata.color }}
              />

              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                style={{ background: `${kata.color}15` }}
              >
                <kata.icon style={{ color: kata.color }} size={28} />
              </div>

              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-[Outfit] font-bold">
                  {kata.level}
                </h3>
                <span
                  className="text-xs px-2.5 py-1 rounded-full font-medium"
                  style={{
                    background: `${kata.color}15`,
                    color: kata.color,
                  }}
                >
                  {kata.belt}
                </span>
              </div>

              <p className="text-muted text-sm leading-relaxed mb-5">
                {kata.description}
              </p>

              <div className="space-y-2">
                {kata.katas.map((name) => (
                  <a
                    key={name}
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(name + ' kata')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-primary/80 hover:text-accent transition-colors cursor-pointer"
                    title={`Watch ${name} on YouTube`}
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: kata.color }}
                    />
                    <span className="hover:underline">{name}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
