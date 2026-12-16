import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Calendar, MapPin, Clock, Music, ChevronDown, Mail, Phone, Users } from 'lucide-react';

// Wedding date - customize this
const WEDDING_DATE = new Date('2025-09-20T16:00:00');

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  function getTimeLeft() {
    const now = new Date().getTime();
    const distance = WEDDING_DATE.getTime() - now;
    if (distance < 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(distance / (1000 * 60 * 60 * 24)),
      hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((distance % (1000 * 60)) / 1000),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 md:gap-8 justify-center flex-wrap">
      {Object.entries(timeLeft).map(([label, value]) => (
        <motion.div
          key={label}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center"
        >
          <div className="w-20 h-20 md:w-24 md:h-24 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg flex items-center justify-center border border-rose-100">
            <span className="text-3xl md:text-4xl font-serif text-rose-800 font-bold">
              {value}
            </span>
          </div>
          <span className="mt-2 text-sm md:text-base text-rose-600 font-medium capitalize">
            {label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function FloatingHearts() {
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 4,
    size: 10 + Math.random() * 20,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-rose-300/30"
          style={{
            left: `${heart.left}%`,
            bottom: '-20px',
            fontSize: `${heart.size}px`,
          }}
          animate={{
            y: [0, -800],
            x: [0, Math.sin(heart.id) * 50],
            opacity: [0, 1, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
}

function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-rose-500 text-lg md:text-xl tracking-widest uppercase mb-4 font-light"
        >
          We're getting married
        </motion.p>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
          className="mb-6"
        >
          <Heart className="w-12 h-12 text-rose-400 mx-auto fill-rose-400" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-5xl md:text-8xl font-serif text-rose-900 mb-2"
        >
          Sarah
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-3xl md:text-5xl font-serif text-rose-400 italic my-2"
        >
          &
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="text-5xl md:text-8xl font-serif text-rose-900 mb-8"
        >
          James
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="flex items-center justify-center gap-3 text-rose-600 text-lg md:text-xl"
        >
          <Calendar className="w-5 h-5" />
          <span>September 20, 2025</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="flex items-center justify-center gap-3 text-rose-600 text-lg md:text-xl mt-2"
        >
          <MapPin className="w-5 h-5" />
          <span>The Grand Garden Estate, Napa Valley</span>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10"
      >
        <ChevronDown className="w-8 h-8 text-rose-400" />
      </motion.div>
    </section>
  );
}

function CountdownSection() {
  return (
    <section className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-5xl font-serif text-rose-900 mb-4">
          Counting Down to Our Special Day
        </h2>
        <p className="text-rose-500 text-lg mb-12">Every moment brings us closer to forever</p>
        <CountdownTimer />
      </motion.div>
    </section>
  );
}

function OurStorySection() {
  const milestones = [
    { date: 'June 2019', title: 'First Meeting', description: 'We met at a coffee shop on a rainy afternoon. One look and we knew something special was beginning.' },
    { date: 'August 2019', title: 'First Date', description: 'A sunset picnic at the park where we talked for hours and lost track of time.' },
    { date: 'December 2020', title: 'Moving In Together', description: 'We decided to share our lives under one roof, filling it with love and laughter.' },
    { date: 'February 2025', title: 'The Proposal', description: 'Under the cherry blossoms in full bloom, James asked the question that changed everything.' },
    { date: 'September 2025', title: 'The Wedding', description: 'Our forever begins. We can\'t wait to celebrate with our favorite people.' },
  ];

  return (
    <section className="py-20 px-4 bg-white/50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-3xl md:text-5xl font-serif text-rose-900 text-center mb-4">
          Our Love Story
        </h2>
        <p className="text-rose-500 text-lg text-center mb-16">How it all began...</p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-rose-200 hidden md:block" />

          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`flex items-center mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex-col md:flex-row`}
            >
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'} mb-4 md:mb-0`}>
                <span className="text-rose-400 font-medium text-sm uppercase tracking-wider">{milestone.date}</span>
                <h3 className="text-2xl font-serif text-rose-800 mt-1">{milestone.title}</h3>
                <p className="text-rose-600 mt-2">{milestone.description}</p>
              </div>
              <div className="hidden md:flex w-4 h-4 bg-rose-400 rounded-full border-4 border-rose-100 z-10 shrink-0" />
              <div className="md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function EventDetailsSection() {
  const events = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Ceremony',
      time: '4:00 PM',
      location: 'The Grand Garden Chapel',
      address: '123 Vineyard Lane, Napa Valley, CA',
      description: 'Join us as we exchange vows in an intimate garden ceremony.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Reception',
      time: '6:00 PM',
      location: 'The Estate Ballroom',
      address: '123 Vineyard Lane, Napa Valley, CA',
      description: 'Dinner, dancing, and celebration to follow the ceremony.',
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: 'After Party',
      time: '10:00 PM',
      location: 'The Terrace Lounge',
      address: '123 Vineyard Lane, Napa Valley, CA',
      description: 'Keep the party going with cocktails and music under the stars.',
    },
  ];

  return (
    <section className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-3xl md:text-5xl font-serif text-rose-900 text-center mb-4">
          Wedding Events
        </h2>
        <p className="text-rose-500 text-lg text-center mb-16">Join us for the celebration</p>

        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-rose-100 text-center hover:shadow-xl transition-shadow duration-300"
            >
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6 text-rose-500">
                {event.icon}
              </div>
              <h3 className="text-2xl font-serif text-rose-800 mb-2">{event.title}</h3>
              <p className="text-rose-500 font-medium text-lg mb-1">{event.time}</p>
              <p className="text-rose-700 font-medium">{event.location}</p>
              <p className="text-rose-400 text-sm mt-1 mb-4">{event.address}</p>
              <p className="text-rose-600 text-sm">{event.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function RSVPSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    attending: 'yes',
    guests: '1',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-20 px-4 bg-white/50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto"
      >
        <h2 className="text-3xl md:text-5xl font-serif text-rose-900 text-center mb-4">
          RSVP
        </h2>
        <p className="text-rose-500 text-lg text-center mb-12">
          Kindly respond by August 1, 2025
        </p>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-rose-100"
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-rose-700 font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none transition bg-white/50"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-rose-700 font-medium mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none transition bg-white/50"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-rose-700 font-medium mb-2">Will you attend?</label>
                  <div className="flex gap-4">
                    {['yes', 'no'].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="attending"
                          value={option}
                          checked={formData.attending === option}
                          onChange={(e) => setFormData({ ...formData, attending: e.target.value })}
                          className="w-4 h-4 text-rose-500 accent-rose-500"
                        />
                        <span className="text-rose-700 capitalize">{option === 'yes' ? 'Joyfully Accept' : 'Regretfully Decline'}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-rose-700 font-medium mb-2">Number of Guests</label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none transition bg-white/50"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-rose-700 font-medium mb-2">Message for the Couple</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none transition bg-white/50 resize-none"
                    placeholder="Share your wishes..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-rose-400 to-rose-600 text-white rounded-xl font-medium text-lg shadow-lg hover:shadow-xl transition-shadow"
                >
                  Send RSVP
                </motion.button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="thanks"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-lg border border-rose-100 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              >
                <Heart className="w-16 h-16 text-rose-400 fill-rose-400 mx-auto mb-6" />
              </motion.div>
              <h3 className="text-2xl font-serif text-rose-800 mb-4">Thank You!</h3>
              <p className="text-rose-600 text-lg">
                {formData.attending === 'yes'
                  ? "We're so excited to celebrate with you! Check your email for confirmation details."
                  : "We're sorry you can't make it. You'll be in our hearts on our special day."}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function DressCodeSection() {
  return (
    <section className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-5xl font-serif text-rose-900 mb-4">
          Dress Code
        </h2>
        <p className="text-rose-500 text-lg mb-12">What to wear</p>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-rose-100">
          <p className="text-2xl font-serif text-rose-800 mb-4">Formal / Black Tie Optional</p>
          <p className="text-rose-600 text-lg mb-8">
            We invite you to dress in your finest attire. Ladies, floor-length gowns or elegant cocktail dresses. 
            Gentlemen, a tuxedo or dark suit would be perfect.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            {['🖤', '🤍', '🩷', '💜', '🤎'].map((emoji, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-4xl"
              >
                {emoji}
              </motion.span>
            ))}
          </div>
          <p className="text-rose-400 text-sm mt-6">
            Suggested palette: Rose, Ivory, Burgundy, Navy, Sage
          </p>
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-16 px-4 text-center bg-gradient-to-t from-rose-100/50 to-transparent">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <Heart className="w-8 h-8 text-rose-400 fill-rose-400 mx-auto mb-6" />
        <p className="text-2xl font-serif text-rose-800 mb-2">Sarah & James</p>
        <p className="text-rose-500 mb-8">September 20, 2025 • Napa Valley, California</p>
        
        <div className="flex justify-center gap-6 text-rose-400 mb-8">
          <a href="mailto:sarah.james.wedding@email.com" className="hover:text-rose-600 transition-colors">
            <Mail className="w-5 h-5" />
          </a>
          <a href="tel:+1234567890" className="hover:text-rose-600 transition-colors">
            <Phone className="w-5 h-5" />
          </a>
        </div>

        <p className="text-rose-400 text-sm">
          Made with ♥ for our special day
        </p>
        <p className="text-rose-300 text-xs mt-4">
          #SarahAndJamesForever
        </p>
      </motion.div>
    </footer>
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-center">
        <div className="flex gap-6 md:gap-8 text-sm md:text-base">
          {['Details', 'Story', 'Events', 'RSVP'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-rose-600 hover:text-rose-800 transition-colors font-medium"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-rose-50 relative overflow-hidden">
      <FloatingHearts />
      <Navigation />
      
      <HeroSection />
      
      <div id="details">
        <CountdownSection />
      </div>
      
      <div id="story">
        <OurStorySection />
      </div>
      
      <div id="events">
        <EventDetailsSection />
      </div>
      
      <DressCodeSection />
      
      <div id="rsvp">
        <RSVPSection />
      </div>
      
      <Footer />
    </div>
  );
}
