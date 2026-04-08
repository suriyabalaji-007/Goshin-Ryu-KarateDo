import { motion, AnimatePresence } from 'framer-motion'
import { Award, Users, Target, ArrowRight, Star, ChevronDown } from 'lucide-react'
import { useState, useEffect } from 'react'
import assets from '../assets.json'

const heroImages = [
  assets.hero.background,
  '/assets/hero_bg.jpeg',
  '/assets/gallery_tournament_2.jpg',
  '/assets/kumite_sparring7.jpg'
]

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function Hero() {
  const [currentImg, setCurrentImg] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % heroImages.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden bg-primary pt-20">
      {/* Background with Parallax and Circulation Effect */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence>
          <motion.div 
            key={currentImg}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ 
              backgroundImage: `url('${heroImages[currentImg]}')`,
              filter: 'brightness(0.38) saturate(1.15)'
            }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-transparent to-primary" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-primary/10 to-transparent" />
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/15 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 rounded-full border border-secondary/30 text-secondary text-sm font-medium tracking-wider uppercase backdrop-blur-sm bg-white/5">
            Since 1998 • Excellence in Martial Arts
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-[Outfit] font-900 text-white leading-[1.05] mb-6"
        >
          Traditional Karate.
          <br />
          <span className="shimmer-text">Modern Excellence.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Build discipline, confidence, and strength through authentic martial
          arts training. Join our world-class dojo and begin your journey.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#contact" className="btn-primary text-base pulse-glow">
            Join Now
          </a>
          <a href="#branches" className="btn-secondary text-base">
            View Branches
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {[
            { value: '25+', label: 'Years Experience' },
            { value: '500+', label: 'Active Students' },
            { value: '50+', label: 'Tournaments Won' },
            { value: '10+', label: 'Expert Senseis' },
          ].map((stat, i) => (
            <div
              key={i}
              className="text-center p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/5"
            >
              <div className="text-2xl sm:text-3xl font-[Outfit] font-bold text-secondary">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-white/50 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-white/70 transition-colors"
      >
        <ChevronDown size={32} />
      </motion.a>
    </section>
  )
}
