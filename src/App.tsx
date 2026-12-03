import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Plus,
  Zap,
  X,
  Sparkles,
  ChevronUp
} from 'lucide-react';
import './index.css';
import { links } from './main';

export interface LinkItem {
  title: string;
  url: string;
  highlight?: boolean;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.5,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 12,
    },
  },
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showPopup, setShowPopup] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [greeting, setGreeting] = useState("SELAMAT SIANG!");
  const headline = "INFO LOKER";

  useEffect(() => {
    // Dynamic Greeting Logic
    const hours = new Date().getHours();
    if (hours >= 5 && hours < 11) setGreeting("SELAMAT PAGI!");
    else if (hours >= 11 && hours < 15) setGreeting("SELAMAT SIANG!");
    else if (hours >= 15 && hours < 18) setGreeting("SELAMAT SORE!");
    else setGreeting("SELAMAT MALAM!");

    // Scroll Listener for Top Button
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);

    // Hide splash after 2.5 seconds
    const timer = setTimeout(() => {
      setShowSplash(false);
      // Show popup 1.5s after splash ends
      setTimeout(() => setShowPopup(true), 1500);
    }, 2500);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="splash"
            className="intro-splash"
            initial={{ opacity: 1 }}
            exit={{
              y: '-100%',
              transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="splash-logo"
            >
              <div className="logo-box">INFO</div>
              <div className="logo-text">LOKER</div>
            </motion.div>
            <motion.div
              className="loading-bar"
              initial={{ width: 0 }}
              animate={{ width: 200 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="link-container">
        {/* Magical Floating Starfield */}
        <div className="starfield">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="star"
              initial={{
                x: Math.random() * window.innerWidth - window.innerWidth / 2,
                y: Math.random() * window.innerHeight - window.innerHeight / 2,
                opacity: 0,
                scale: 0
              }}
              animate={{
                x: [
                  Math.random() * 100 - 50,
                  Math.random() * 100 - 50,
                  Math.random() * 100 - 50
                ],
                y: [
                  Math.random() * 100 - 50,
                  Math.random() * 100 - 50,
                  Math.random() * 100 - 50
                ],
                opacity: [0.2, 0.8, 0.2],
                scale: [Math.random() * 0.5 + 0.5, 1.2, Math.random() * 0.5 + 0.5]
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 5
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
              }}
            />
          ))}
        </div>

        {/* Intro Background Elements */}
        <motion.div
          className="bg-accent-circle"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        {/* Greeting Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="greeting-badge"
        >
          <Zap size={10} style={{ marginRight: 4 }} /> {greeting}
        </motion.div>

        {/* Main Headline with Character Reveal */}
        <h1 className="headline" aria-label="INFO LOKER LAMPUNG.">
          {headline.split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.5 + i * 0.05,
                duration: 0.3,
              }}
            >
              {char}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, type: 'spring' }}
            style={{ color: '#D32F2F' }}
          >
            .
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="bio-text"
        >
          Media Informasi lowongan kerja Lampung & Nasional Terpercaya
        </motion.p>

        {/* Links List with Staggered Entrance and Living Animation */}
        <motion.div
          className="link-container"
          style={{ width: '100%', gap: '12px' }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {links.map((link, i) => (
            <motion.a
              key={link.title}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover="hover"
              whileTap={{ scale: 0.92, transition: { type: "spring", stiffness: 400, damping: 10 } }}
              animate={{
                y: [0, -4, 0],
                transition: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.2 + 2
                }
              }}
              className={`pill-card ${link.highlight ? 'highlight' : ''}`}
            >
              {/* Shimmer Effect */}
              <motion.div
                className="shimmer"
                variants={{
                  hover: { x: ['-100%', '100%'] }
                }}
                transition={{ duration: 1, ease: "easeInOut" }}
              />

              <motion.div
                className="card-content"
                variants={{
                  hover: { x: 5 }
                }}
              >
                <div className="plus-icon-bg">
                  <motion.div
                    variants={{
                      hover: { rotate: 180, scale: 1.2 }
                    }}
                  >
                    <Plus size={14} className="plus-icon" />
                  </motion.div>
                </div>
                <span>{link.title}</span>
              </motion.div>

              <motion.div
                variants={{
                  hover: { x: 8, scale: 1.1, color: link.highlight ? '#FFFFFF' : '#0047FF' }
                }}
              >
                <ArrowRight size={18} />
              </motion.div>
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Pop-up Notification with Overlay */}
      <AnimatePresence>
        {showPopup && (
          <>
            <motion.div
              className="popup-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPopup(false)}
            />
            <motion.div
              className="welcome-popup"
              initial={{ scale: 0.8, opacity: 0, x: '-50%', y: '-40%' }}
              animate={{ scale: 1, opacity: 1, x: '-50%', y: '-50%' }}
              exit={{ scale: 0.8, opacity: 0, x: '-50%', y: '-60%' }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            >
              <div className="popup-icon"><Sparkles size={24} /></div>
              <div className="popup-body">
                <strong>Selamat Datang!</strong>
                <p>Senang melihat Anda di sini.</p>
              </div>
              <motion.button
                className="close-popup"
                onClick={() => setShowPopup(false)}
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(0,0,0,0.1)' }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={18} />
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            className="scroll-top-btn"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
          >
            <ChevronUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
