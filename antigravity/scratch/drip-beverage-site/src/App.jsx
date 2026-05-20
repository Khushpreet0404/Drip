import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Products from './components/Products';
import WhyAluminium from './components/WhyAluminium';
import Wellness from './components/Wellness';
import SocialProof from './components/SocialProof';
import Partner from './components/Partner';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Mimic asset loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-[#080b11] z-[9999] flex flex-col items-center justify-center"
          >
            <div className="relative flex flex-col items-center">
              {/* Pulsing Water drop background icon */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-24 h-24 rounded-full bg-brand-blue/10 blur-xl absolute -top-8"
              />

              {/* Logo text */}
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-5xl font-bold font-display tracking-widest text-white mb-2"
              >
                DRIP<span className="text-brand-blue">.</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 0.7 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xs uppercase tracking-widest text-slate-300 font-medium"
              >
                Hydration, Reimagined
              </motion.p>

              {/* Progress bar container */}
              <div className="w-32 h-[1px] bg-white/10 mt-6 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ left: '-100%' }}
                  animate={{ left: '100%' }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute w-1/2 h-full bg-gradient-to-r from-brand-blue to-brand-green"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative min-h-screen bg-brand-charcoal overflow-x-hidden">
        {/* Scroll Progress Bar */}
        <div className="fixed top-0 left-0 w-full h-[3px] z-[999] pointer-events-none">
          <div 
            className="h-full bg-gradient-to-r from-brand-blue to-brand-green transition-transform duration-75 origin-left"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        {/* Global Navigation */}
        <Navbar />

        {/* Sections */}
        <main>
          <Hero />
          <Mission />
          <Products />
          <WhyAluminium />
          <Wellness />
          <SocialProof />
          <Partner />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
