import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
}

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    
    const scriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL
    
    if (!scriptUrl) {
      console.error('VITE_GOOGLE_SCRIPT_URL is not defined in .env')
      // Fallback for demo if URL is missing
      setTimeout(() => {
        setSubmitting(false)
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 5000)
        setFormData({ name: '', email: '', phone: '', message: '' })
      }, 1500)
      return
    }

    try {
      // Use URLSearchParams for application/x-www-form-urlencoded
      // This is the most reliable way to send data to GAS with no-cors
      const formDataObj = new URLSearchParams()
      Object.keys(formData).forEach(key => formDataObj.append(key, formData[key]))

      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors', 
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formDataObj.toString(),
      })
      
      console.log('Submission sent to:', scriptUrl)
      setSubmitting(false)
      setSubmitted(true)
      setFormData({ name: '', email: '', phone: '', message: '' })
      setTimeout(() => setSubmitted(false), 5000)
      
    } catch (err) {
      console.error('Submission error:', err)
      setError('Something went wrong. Please try again later.')
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="section-padding bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
        >
          <h2 className="section-title text-primary">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <div className="accent-bar" />
          <p className="section-subtitle">
            Ready to begin your karate journey? Contact us today for a free
            trial class.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            custom={1}
            variants={fadeInUp}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-muted mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all bg-white/5 backdrop-blur-md text-primary"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all bg-white/5 backdrop-blur-md text-primary"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-muted mb-2">
                  Phone (optional)
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all bg-white/5 backdrop-blur-md text-primary"
                  placeholder="+91 9876543210"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all bg-white/5 backdrop-blur-md text-primary resize-none"
                  placeholder="Tell us about your interest in karate..."
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className={`btn-primary w-full justify-center text-base ${submitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {submitting ? (
                  'Sending...'
                ) : submitted ? (
                  '✓ Message Sent!'
                ) : (
                  <>
                    <Send size={18} /> Send Message
                  </>
                )}
              </button>
              {error && (
                <p className="text-accent text-sm text-center mt-2">{error}</p>
              )}
              {submitted && !error && (
                <p className="text-green-600 text-sm text-center mt-2">
                  Thank you! We'll get back to you shortly.
                </p>
              )}
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            custom={2}
            variants={fadeInUp}
            className="lg:col-span-2 space-y-6"
          >
            {[
              {
                icon: MapPin,
                title: 'Visit Us',
                lines: ['V.N.R. Vivekananda Vidyalaya School Ground, Gangai Amman Nagar Road, Gangaiamman Nagar, Maduravoyal, Chennai, Tamil Nadu 600095'],},
              {
                icon: Phone,
                title: 'Call Us',
                lines: ['+91 90940 75500', '+91 99624 34596'],
              },
              {
                icon: Mail,
                title: 'Email Us',
                lines: ['goshinryukaratetamilnadu@gmail.com', 'tngoshinryu@gmail.com'],
              },
              {
                icon: Clock,
                title: 'Hours',
                lines: ['Saturday: 6:00 AM – 7:30 AM', 'Sunday: 6:00 AM – 10:00 AM'],
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="font-[Outfit] font-bold text-primary mb-1">
                    {item.title}
                  </h4>
                  {item.lines.map((line) => (
                    <p key={line} className="text-muted text-sm">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Map Placeholder */}
            <div className="rounded-xl overflow-hidden h-48 bg-gray-200 mt-4">
              <iframe
                title="Dojo Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d632.2372468037553!2d80.16436805918963!3d13.056065780019525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52616abb10e217%3A0x145ca280667ba529!2sVNR%20Vivekananda%20Vidyalaya%20School!5e0!3m2!1sen!2sin!4v1774963618972!5m2!1sen!2sin"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
