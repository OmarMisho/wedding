import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar, MapPin, Clock, ChevronDown, Mail, Phone, Music } from 'lucide-react';

// Wedding date - January 14, 2027
const WEDDING_DATE = new Date('2027-01-14T16:00:00');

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
          Maha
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
          Omar
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="flex items-center justify-center gap-3 text-rose-600 text-lg md:text-xl"
        >
          <Calendar className="w-5 h-5" />
          <span>January 14, 2027</span>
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

function WeddingEventSection() {
  return (
    <section className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-3xl md:text-5xl font-serif text-rose-900 text-center mb-4">
          Our Wedding
        </h2>
        <p className="text-rose-500 text-lg text-center mb-16">Join us for the celebration</p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-rose-100 text-center"
        >
          <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6 text-rose-500">
            <Music className="w-10 h-10" />
          </div>
          <h3 className="text-3xl font-serif text-rose-800 mb-4">Wedding Ceremony & Reception</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 text-rose-600 text-lg">
              <Calendar className="w-5 h-5" />
              <span className="font-medium">Wednesday, January 14, 2027</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-rose-600 text-lg">
              <Clock className="w-5 h-5" />
              <span className="font-medium">4:00 PM</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-rose-600 text-lg">
              <MapPin className="w-5 h-5" />
              <span className="font-medium">The Grand Garden Estate</span>
            </div>
            <p className="text-rose-400 text-base">123 Vineyard Lane, Napa Valley, CA</p>
          </div>

          <p className="text-rose-600 mt-8 text-lg">
            Join us as we celebrate our love with an intimate ceremony followed by dinner, dancing, and festivities.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

function LocationSection() {
  // Replace this URL with your actual Google Maps link
  const googleMapsUrl = 'https://maps.google.com/?q=38.5025,-122.2654';

  return (
    <section className="py-20 px-4 bg-white/50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-5xl font-serif text-rose-900 mb-4">
          Venue Location
        </h2>
        <p className="text-rose-500 text-lg mb-12">Find your way to our celebration</p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-rose-100"
        >
          <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6 text-rose-500">
            <MapPin className="w-10 h-10" />
          </div>

          <h3 className="text-2xl font-serif text-rose-800 mb-2">The Grand Garden Estate</h3>
          <p className="text-rose-500 text-lg mb-2">123 Vineyard Lane</p>
          <p className="text-rose-400 mb-8">Napa Valley, California 94558</p>

          {/* Embedded Google Map */}
          <div className="rounded-2xl overflow-hidden shadow-md mb-8 border border-rose-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50000!2d-122.2654!3d38.5025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDMwJzA5LjAiTiAxMjLCsDE1JzU1LjQiVw!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Wedding Venue Location"
              className="w-full"
            />
          </div>

          <motion.a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-400 to-rose-600 text-white rounded-xl font-medium text-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            <MapPin className="w-5 h-5" />
            Open in Google Maps
          </motion.a>

          <div className="mt-8 grid md:grid-cols-2 gap-6 text-left">
            <div className="bg-rose-50/50 rounded-xl p-6">
              <h4 className="font-serif text-rose-800 text-lg mb-2">🚗 By Car</h4>
              <p className="text-rose-600 text-sm">
                Free parking is available on-site. The venue is easily accessible from Highway 29.
              </p>
            </div>
            <div className="bg-rose-50/50 rounded-xl p-6">
              <h4 className="font-serif text-rose-800 text-lg mb-2">🏨 Nearby Hotels</h4>
              <p className="text-rose-600 text-sm">
                Several hotels are within 10 minutes. A room block will be announced soon.
              </p>
            </div>
          </div>
        </motion.div>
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
        <p className="text-2xl font-serif text-rose-800 mb-2">Maha & Omar</p>
        <p className="text-rose-500 mb-8">January 14, 2027 • Napa Valley, California</p>
        
        <div className="flex justify-center gap-6 text-rose-400 mb-8">
          <a href="mailto:maha.omar.wedding@email.com" className="hover:text-rose-600 transition-colors">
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
          #MahaAndOmarForever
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
          {['Countdown', 'Event', 'Location'].map((item) => (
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
      
      <div id="countdown">
        <CountdownSection />
      </div>
      
      <div id="event">
        <WeddingEventSection />
      </div>
      
      <div id="location">
        <LocationSection />
      </div>
      
      <Footer />
    </div>
  );
}
