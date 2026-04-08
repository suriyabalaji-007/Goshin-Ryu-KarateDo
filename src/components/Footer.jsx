import {
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
  ArrowUp,
  Mail,
  Phone,
} from 'lucide-react'
import assets from '../assets.json'

const footerLinks = {
  'Quick Links': [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Kata', href: '#kata' },
    { name: 'Kumite', href: '#kumite' },
    { name: 'Contact', href: '#contact' },
  ],
  Training: [
    { name: 'Instructors', href: '#instructors' },
    { name: 'Branches', href: '#branches' },
    { name: 'Events', href: '#events' },
    { name: 'Media', href: '#media' },
  ],
}

const socialLinks = [
  { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61571566161395', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/goshin_ryu_karatedo?igsh=MWt4cHNsaTR0NGw1Yg==', label: 'Instagram' },
  { icon: Youtube, href: 'https://www.youtube.com/@tngoshinryu9720', label: 'YouTube' },
  { icon: MessageCircle, href: 'https://whatsapp.com/channel/0029VaV20oEA2pLHofGQpz1B', label: 'WhatsApp' },
]

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-primary text-white/80 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={assets.branding.logo}
                alt={assets.branding.name}
                className="w-28 h-28 rounded-full object-cover border-2 border-secondary/50"
              />
              <div>
                <span className="font-[Outfit] font-bold text-2xl tracking-wide block text-white">
                  {assets.branding.name}
                </span>
                <span className="text-secondary font-[Outfit] font-bold text-xl">
                  {assets.branding.subName}
                </span>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm mb-6">
              Building discipline, confidence, and strength through authentic
              martial arts training since 1998. Join our world-class dojo and
              begin your journey to excellence.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/50 hover:bg-accent hover:text-white transition-all duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-[Outfit] font-bold text-white mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-white/40 hover:text-white text-sm transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div>
            <h4 className="font-[Outfit] font-bold text-white mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/40">
                <Mail size={16} className="text-accent shrink-0 mt-0.5" />
                <span>goshinryukaratetamilnadu@gmail.com</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/40">
                <Phone size={16} className="text-accent shrink-0 mt-0.5" />
                <span>+91 9094075500</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © 2025 {assets.branding.name} {assets.branding.subName}. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:bg-accent hover:text-white transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}
