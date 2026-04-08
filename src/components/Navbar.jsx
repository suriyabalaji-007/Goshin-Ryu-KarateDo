import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import assets from '../assets.json'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Kata', href: '#kata' },
  { name: 'Kumite', href: '#kumite' },
  { name: 'Instructors', href: '#instructors' },
  { name: 'Media', href: '#media' },
  { name: 'Branches', href: '#branches' },
  { name: 'Events', href: '#events' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/10 backdrop-blur-2xl shadow-2xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-500 ${scrolled ? 'h-24' : 'h-32'}`}>
          {/* Logo */}
          <a href="#home" className="flex items-center gap-4 group">
            <img
              src={assets.branding.logo}
              alt={assets.branding.name}
              className={`rounded-full object-cover border-2 border-secondary/50 shadow-lg shadow-accent/20 group-hover:scale-105 transition-all duration-300 ${
                scrolled ? 'w-24 h-24' : 'w-32 h-32'
              }`}
            />
            <div>
              <span className={`${scrolled ? 'text-primary' : 'text-white'} font-[Outfit] font-bold text-xl tracking-wide transition-colors block`}>
                {assets.branding.name}
              </span>
              <span className="text-secondary font-[Outfit] font-bold text-lg">
                {assets.branding.subName}
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`${scrolled ? 'text-primary/70 hover:text-primary' : 'text-white/70 hover:text-white'} px-3 py-2 text-sm font-medium transition-colors duration-300 relative group`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent group-hover:w-3/4 transition-all duration-300 rounded-full`} />
              </a>
            ))}
            <a
              href="#contact"
              className="ml-4 btn-primary text-sm !py-2.5 !px-5"
            >
              Join Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`${scrolled ? 'text-primary' : 'text-white'} lg:hidden p-2 hover:bg-black/5 rounded-lg transition`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/15 backdrop-blur-3xl border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="block text-primary/80 hover:text-primary hover:bg-black/5 px-4 py-3 rounded-lg text-base font-medium transition-all"
                >
                  {link.name}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="block btn-primary text-center mt-4 !rounded-lg"
              >
                Join Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
