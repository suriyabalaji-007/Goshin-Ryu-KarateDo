import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Award, Users, Target, Heart, Flame, Clock, ChevronLeft, ChevronRight } from 'lucide-react'
import assets from '../assets.json'

const aboutImages = [
  '/assets/about_action.jpeg',
  '/assets/gallery_training_1.jpeg',
  '/assets/gallery_dojo_1.jpeg',
  '/assets/gallery_tournament_1.jpg',
  '/assets/kumite_sparring1.jpg',
  '/assets/gallery_kids_1.jpg'
]

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
}

const philosophyItems = [
  {
    icon: Award,
    title: 'Discipline',
    desc: 'Cultivating mental fortitude and self-control through rigorous martial arts practice.',
  },
  {
    icon: Users,
    title: 'Community',
    desc: 'Building lifelong bonds in a respectful and supportive dojo environment.',
  },
  {
    icon: Target,
    title: 'Precision',
    desc: 'Mastering technique through dedicated repetition and expert guidance.',
  },
  {
    icon: Heart,
    title: 'Respect',
    desc: 'Honoring the traditions and values that define the way of karate.',
  },
]

const historyTimeline = [
  {
    year: '1998',
    title: 'Foundation',
    desc: 'Our dojo was founded by Sensei Takeshi Yamamoto with a vision to bring authentic Shotokan karate to the community.',
  },
  {
    year: '2005',
    title: 'First National Championship',
    desc: 'Our students competed at the national level for the first time, bringing home 3 gold medals.',
  },
  {
    year: '2012',
    title: 'International Recognition',
    desc: 'Affiliated with the World Karate Federation and hosted our first international training seminar.',
  },
  {
    year: '2018',
    title: 'New Academy Campus',
    desc: 'Expanded to a state-of-the-art 10,000 sq ft training facility with modern amenities.',
  },
  {
    year: '2024',
    title: '500+ Active Students',
    desc: 'Reached a milestone of over 500 active students across youth, adult, and competition programs.',
  },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [currentImg, setCurrentImg] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % aboutImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextImg = () => setCurrentImg((prev) => (prev + 1) % aboutImages.length)
  const prevImg = () => setCurrentImg((prev) => (prev - 1 + aboutImages.length) % aboutImages.length)

  return (
    <section id="about" className="section-padding bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto pt-24">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
        >
          <h2 className="section-title text-primary">
            About Our <span className="text-accent">Academy</span>
          </h2>
          <div className="accent-bar" />
          <p className="section-subtitle">
            Rooted in centuries of tradition, our academy blends classical
            Shotokan karate with modern training methodologies to forge strong
            minds and bodies.
          </p>
        </motion.div>

        {/* Two-Column Layout: Image + About Text */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            custom={1}
            variants={fadeInUp}
            className="relative group"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-accent/10 relative h-[420px]">
              <AnimatePresence>
                <motion.img
                  key={currentImg}
                  src={aboutImages[currentImg]}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 1.2, ease: 'easeInOut' }}
                  alt="Karate training in dojo"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
              </AnimatePresence>
              
              {/* Image Transition Controls */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between px-4">
                <button 
                  onClick={prevImg}
                  className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-accent transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  onClick={nextImg}
                  className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-accent transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Progress Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {aboutImages.map((_, idx) => (
                  <div 
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentImg ? 'w-6 bg-accent' : 'w-2 bg-white/50'}`}
                  />
                ))}
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-36 h-36 bg-gradient-to-br from-accent to-accent-dark rounded-2xl flex items-center justify-center text-white shadow-xl shadow-accent/30 z-20">
              <div className="text-center">
                <div className="text-3xl font-bold font-[Outfit]">25+</div>
                <div className="text-xs opacity-80">Years of<br />Excellence</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            custom={2}
            variants={fadeInUp}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              <Flame size={14} />
              Our Story
            </div>
            <h3 className="text-2xl md:text-3xl font-bold font-[Outfit] mb-4 text-primary">
              The Way of the <span className="text-accent">Empty Hand</span>
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              Goshin Ryu Karate is the most successful Karate club in the government 
              recognised Karate Indian Organisation. Karate is a great person 
              development system teaching life skills that develop self confidence, 
              self esteem and discipline, as well as being a great deal of fun!
            </p>
            <p className="text-muted leading-relaxed mb-4">
              Founded in 1998 by Grandmaster Takeshi Yamamoto, our academy has been
              dedicated to preserving the authentic art of Shotokan karate while
              adapting to the needs of modern practitioners. What began as a
              small training hall with 12 students has grown into one of the
              region's most respected martial arts institutions.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              Our sensei team brings decades of international competition and
              teaching experience. From young beginners discovering
              self-discipline to seasoned athletes pursuing competition
              excellence, we provide a structured path for every student.
            </p>
            <p className="text-muted leading-relaxed mb-6">
              Our training covers kata, kumite, and the philosophical
              foundations that make karate more than just a sport — it is a
              lifelong path of self-improvement and honor.
            </p>
            <a href="#schedule" className="btn-primary">
              Start Your Journey
            </a>
          </motion.div>
        </div>

        {/* History Timeline */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          custom={3}
          variants={fadeInUp}
          className="mb-20"
        >
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-3">
              <Clock size={14} />
              Our Journey
            </div>
            <h3 className="text-2xl md:text-3xl font-bold font-[Outfit] text-primary">
              A Legacy of <span className="text-accent">Excellence</span>
            </h3>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-0.5 top-0 bottom-0 w-1 bg-gradient-to-b from-accent via-accent/50 to-accent/10 rounded-full" />

            <div className="space-y-10">
              {historyTimeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.15 }}
                  className={`relative flex flex-col md:flex-row items-start gap-6 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-white shadow-lg shadow-accent/30 z-10" />

                  {/* Card */}
                  <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                    <div className="glass-card p-6 border border-accent/10 hover:border-accent/30 transition-colors">
                      <span className="inline-block px-3 py-1 rounded-full bg-accent text-white text-xs font-bold mb-3 shadow-sm shadow-accent/30">
                        {item.year}
                      </span>
                      <h4 className="font-[Outfit] font-bold text-lg text-primary mb-2">
                        {item.title}
                      </h4>
                      <p className="text-muted text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Spacer for other side */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Philosophy Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {philosophyItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={i + 8}
              variants={fadeInUp}
              className="rounded-2xl p-6 text-center group bg-gradient-to-br from-accent/5 to-accent/[0.02] border border-accent/10 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                <item.icon className="text-accent group-hover:text-white transition-colors" size={26} />
              </div>
              <h4 className="font-[Outfit] font-bold text-lg mb-2 text-primary">
                {item.title}
              </h4>
              <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
