import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, User, Clock, Phone } from 'lucide-react'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
}

const branchesData = [
  {
    id: 1,
    name: 'Main Dojo - Headquarters (Maduravoyal)',
    location: 'V.N.R. Vivekananda Vidyalaya School Ground, Gangai Amman Nagar, Maduravoyal, Chennai - 600095',
    instructor: 'Renshi K.Sivakumar (3rd Dan Black Belt)',
    times: 'Sat: 6AM - 8AM | Sun: 6AM - 10AM',
    contact: '+91 9094075500',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d632.2372468037553!2d80.16436805918963!3d13.056065780019525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52616abb10e217%3A0x145ca280667ba529!2sVNR%20Vivekananda%20Vidyalaya%20School!5e0!3m2!1sen!2sin!4v1774963618972!5m2!1sen!2sin'
  },
  {
    id: 2,
    name: 'West Mambalam',
    location: 'Tiny Todds Therapy Care Opposite, 2nd St, KV Colony, Kasi Viswanathar Colony, West Mambalam, Chennai, Tamil Nadu 600033',
    instructor: 'Sensei KrishnaKanth (1st Dan Black Belt)',
    times: 'Wed: 6PM - 7PM | Sat: 6AM - 7AM',
    contact: '+91 63812 50663',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4031.010843047268!2d80.21973117682741!3d13.038317085751638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52676a48755ba7%3A0x2ab661213efe9ef3!2sTiny%20Todds%20Therapy%20Care!5e0!3m2!1sen!2sin!4v1775189495550!5m2!1sen!2sin'
  },
  {
    id: 3,
    name: 'Vanagaram',
    location: 'JoyFozan Apartment, Kannaiamman Nagar, Vanagaram, Chennai, Tamil Nadu 600095',
    instructor: 'Sensei Suriyabalaji (1st Dan Black Belt)',
    times: 'Tue: 6PM - 7PM | Thur: 6PM - 7PM',
    contact: '+91 99624 34596',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6864620192355!2d80.15571297454785!3d13.055618613031728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5261d6ae93a085%3A0x7529586bb026e7ec!2sJoyFozan%20Apartment!5e0!3m2!1sen!2sin!4v1775447831644!5m2!1sen!2sin'
  },
  /*{
    id: 4,
    name: 'K.K. Nagar',
    location: 'Tiny Todds Therapy Care Opposite, 2nd St, KV Colony, Kasi Viswanathar Colony, West Mambalam, Chennai, Tamil Nadu 600033',
    instructor: 'Sensei KrishnaKanth (1st Dan Black Belt)',
    times: 'Wed: 6PM - 7PM | Sat: 6AM - 7AM',
    contact: '+91 63812 50663',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4031.010843047268!2d80.21973117682741!3d13.038317085751638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52676a48755ba7%3A0x2ab661213efe9ef3!2sTiny%20Todds%20Therapy%20Care!5e0!3m2!1sen!2sin!4v1775189495550!5m2!1sen!2sin'
  },
  {
    id: 5,
    name: 'Porur',
    location: 'Tiny Todds Therapy Care Opposite, 2nd St, KV Colony, Kasi Viswanathar Colony, West Mambalam, Chennai, Tamil Nadu 600033',
    instructor: 'Sensei KrishnaKanth (1st Dan Black Belt)',
    times: 'Wed: 6PM - 7PM | Sat: 6AM - 7AM',
    contact: '+91 63812 50663',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4031.010843047268!2d80.21973117682741!3d13.038317085751638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52676a48755ba7%3A0x2ab661213efe9ef3!2sTiny%20Todds%20Therapy%20Care!5e0!3m2!1sen!2sin!4v1775189495550!5m2!1sen!2sin'
  },
  {
    id: 6,
    name: 'Padi',
    location: '789 East Blvd, Eastside',
    instructor: 'Sensei Sivakumar',
    times: 'Tue, Thu: 5PM - 9PM | Sat: 9AM - 1PM',
    contact: '+1 (555) 456-7890',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.183428514109!2d-74.04668902384876!3d40.69223364414078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25090129c363d%3A0x40c6a5770d25022b!2sStatue%20of%20Liberty!5e0!3m2!1sen!2s!4v1698244304856!5m2!1sen!2s'
  }*/

]

export default function Branches() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section 
      id="branches" 
      className="section-padding relative overflow-hidden bg-primary text-white" 
      ref={ref}
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(15, 15, 15, 0.75), rgba(15, 15, 15, 0.65), rgba(15, 15, 15, 0.85)), url('/assets/branches-user.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Background Overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary opacity-60 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
        >
          <h2 className="section-title text-white">
            Our <span className="text-accent">Branches</span>
          </h2>
          <div className="accent-bar" />
          <p className="section-subtitle !text-white/50">
            Find a training location near you. Each of our branches offers authentic instruction under certified senseis.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {branchesData.map((branch, i) => (
            <motion.div
              key={branch.id}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              custom={i + 1}
              variants={fadeInUp}
              className="glass-card-dark p-6 rounded-2xl border border-white/10 hover:border-accent/50 transition-colors"
            >
              <h3 className="text-2xl font-[Outfit] font-bold text-white mb-6 border-b border-white/10 pb-4">
                {branch.name}
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <User className="text-accent shrink-0 mt-1" size={18} />
                  <div>
                    <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Instructor</div>
                    <div className="text-white/90">{branch.instructor}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="text-secondary shrink-0 mt-1" size={18} />
                  <div>
                    <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Location</div>
                    <div className="text-white/90">{branch.location}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="text-purple-400 shrink-0 mt-1" size={18} />
                  <div>
                    <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Timing</div>
                    <div className="text-white/90">{branch.times}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="text-green-400 shrink-0 mt-1" size={18} />
                  <div>
                    <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Contact</div>
                    <div className="text-white/90">{branch.contact}</div>
                  </div>
                </div>
              </div>

              {/* Google Map Embedded iframe */}
              <div className="mt-6 rounded-xl overflow-hidden border border-white/10 h-48">
                <iframe
                  src={branch.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${branch.name} Location Map`}
                  className="w-full h-full grayscale-[0.8] hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
