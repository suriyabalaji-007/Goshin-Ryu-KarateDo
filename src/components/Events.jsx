import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Calendar, MapPin, Trophy, GraduationCap } from 'lucide-react'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
}

const events = [
  {
    icon: Trophy,
    title: 'Regional Karate Championship',
    date: 'April 15, 2026',
    location: 'Tokyo Arena Sports Complex',
    type: 'Tournament',
    color: '#e63946',
    description: 'Annual regional championship featuring kata and kumite divisions for all belt levels.',
  },
  {
    icon: GraduationCap,
    title: 'Belt Grading Examination',
    date: 'April 26, 2026',
    location: 'Academy Main Dojo',
    type: 'Belt Test',
    color: '#d4af37',
    description: 'Quarterly belt grading for students who have completed the required training hours.',
  },
  {
    icon: Calendar,
    title: 'Summer Intensive Workshop',
    date: 'May 01–30, 2026',
    location: 'Academy Training Center',
    type: 'Workshop',
    color: '#3b82f6',
    description: 'Three-day immersive training with guest international senseis. Limited spots available.',
  },
  {
    icon: Trophy,
    title: 'National Open Championship',
    date: 'August 10, 2026',
    location: 'Metropolitan Sports Hall',
    type: 'Tournament',
    color: '#e63946',
    description: 'Prestigious national-level competition. Our academy sends top athletes every year.',
  },
]

function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0 })

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const target = new Date(targetDate).getTime()
      const diff = target - now
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          mins: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        })
      }
    }, 60000)
    // Initial calc
    const now = new Date().getTime()
    const target = new Date(targetDate).getTime()
    const diff = target - now
    if (diff > 0) {
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      })
    }
    return () => clearInterval(timer)
  }, [targetDate])

  return (
    <div className="flex gap-3 mt-3">
      {[
        { val: timeLeft.days, label: 'Days' },
        { val: timeLeft.hours, label: 'Hrs' },
        { val: timeLeft.mins, label: 'Min' },
      ].map((t) => (
        <div
          key={t.label}
          className="bg-white/10 rounded-lg px-3 py-2 text-center min-w-[50px]"
        >
          <div className="text-lg font-bold font-[Outfit] text-white">
            {t.val}
          </div>
          <div className="text-[10px] text-white/50 uppercase">{t.label}</div>
        </div>
      ))}
    </div>
  )
}

export default function Events() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section 
      id="events" 
      className="section-padding relative overflow-hidden bg-primary text-white" 
      ref={ref}
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(15, 15, 15, 0.65), rgba(15, 15, 15, 0.55), rgba(15, 15, 15, 0.75)), url('/assets/events-bg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Background Overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary opacity-60 pointer-events-none" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
        >
          <h2 className="section-title text-white">
            Upcoming <span className="text-accent">Events</span>
          </h2>
          <div className="accent-bar" />
          <p className="section-subtitle !text-white/50">
            Stay engaged with tournaments, workshops, and belt examinations
            throughout the year.
          </p>
        </motion.div>

        {/* Featured Event with Countdown */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          custom={1}
          variants={fadeInUp}
          className="glass-card-dark p-8 mb-8 border border-accent/20"
        >
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Trophy className="text-accent" size={32} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs px-3 py-1 rounded-full bg-accent/20 text-accent font-medium">
                  NEXT EVENT
                </span>
              </div>
              <h3 className="text-2xl font-[Outfit] font-bold mb-2">
                {events[0].title}
              </h3>
              <p className="text-white/50 text-sm mb-3">
                {events[0].description}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-white/40">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} /> {events[0].date}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} /> {events[0].location}
                </span>
              </div>
              <CountdownTimer targetDate="2026-04-15" />
            </div>
          </div>
        </motion.div>

        {/* Other Events */}
        <div className="grid md:grid-cols-3 gap-6">
          {events.slice(1).map((event, i) => (
            <motion.div
              key={event.title}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={i + 2}
              variants={fadeInUp}
              className="glass-card-dark p-6"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${event.color}15` }}
              >
                <event.icon style={{ color: event.color }} size={22} />
              </div>
              <span
                className="text-xs px-2.5 py-1 rounded-full font-medium"
                style={{
                  background: `${event.color}20`,
                  color: event.color,
                }}
              >
                {event.type}
              </span>
              <h4 className="font-[Outfit] font-bold text-lg mt-3 mb-2">
                {event.title}
              </h4>
              <p className="text-white/40 text-sm leading-relaxed mb-3">
                {event.description}
              </p>
              <div className="flex items-center gap-4 text-xs text-white/30">
                <span className="flex items-center gap-1">
                  <Calendar size={12} /> {event.date}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={12} /> {event.location.split(',')[0]}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
