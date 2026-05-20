import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Flame, Sparkles, Leaf } from 'lucide-react';
import bottleImage from '../assets/drip_bottle_render.png';

export default function Hero() {
  const { scrollY } = useScroll();
  const bottleY = useTransform(scrollY, [0, 800], [0, 150]);
  const bottleScale = useTransform(scrollY, [0, 800], [1, 0.85]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const handleScrollToFlavors = (e) => {
    e.preventDefault();
    const target = document.querySelector('#flavors');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollToPartners = (e) => {
    e.preventDefault();
    const target = document.querySelector('#partners');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-brand-charcoal">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 z-0">
        {/* Cyan blur blob */}
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 40, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-brand-blue/15 rounded-full blur-[100px]"
        />
        {/* Green blur blob */}
        <motion.div
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 40, -30, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-brand-green/10 rounded-full blur-[120px]"
        />
        {/* Silver backdrop glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
        {/* Hero Copywriting */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          {/* Micro pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel-light border-white/10 text-xs font-semibold uppercase tracking-widest text-slate-300 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-brand-blue" />
            <span>The Hydration Revolution</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight font-display text-white leading-none mb-6">
            Hydration, <br className="hidden md:inline" />
            <span className="text-gradient-silver">Reimagined.</span>
          </h1>

          <p className="text-base md:text-lg text-slate-300 max-w-lg mb-10 leading-relaxed font-light">
            DRIP packages pristine functional water and clean ingredients in infinitely recyclable premium aluminium bottles. Zero plastic, zero compromise on taste, maximum environmental focus.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <a
              href="#flavors"
              onClick={handleScrollToFlavors}
              className="w-full sm:w-auto text-center px-8 py-4 bg-white text-brand-charcoal hover:bg-slate-200 rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-200 hover:scale-[1.03] shadow-lg shadow-white/5"
            >
              Explore Flavors
            </a>
            <a
              href="#partners"
              onClick={handleScrollToPartners}
              className="w-full sm:w-auto text-center px-8 py-4 glass-panel border-white/10 hover:border-white/20 text-white rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-200 hover:bg-white/5"
            >
              Partner With Us
            </a>
          </div>

          {/* Quick value props */}
          <div className="grid grid-cols-3 gap-6 border-t border-white/5 pt-8 mt-12 w-full max-w-md">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="text-gradient-blue text-lg font-bold font-display">0%</span>
              <span className="text-slate-400 text-xs mt-1">Plastic Waste</span>
            </div>
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="text-gradient-green text-lg font-bold font-display">100%</span>
              <span className="text-slate-400 text-xs mt-1">Recyclable</span>
            </div>
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="text-white text-lg font-bold font-display">Pure</span>
              <span className="text-slate-400 text-xs mt-1">Electrolytes</span>
            </div>
          </div>
        </motion.div>

        {/* Hero Visual Render */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          style={{ y: bottleY, scale: bottleScale }}
          className="flex justify-center items-center relative"
        >
          {/* Neon halo background glow */}
          <div className="absolute w-[280px] md:w-[380px] h-[280px] md:h-[380px] bg-brand-blue/10 rounded-full blur-[80px] -z-10 animate-pulse-slow" />
          
          {/* Main Floating Bottle Container */}
          <motion.div className="animate-float relative">
            <img
              src={bottleImage}
              alt="DRIP Premium Aluminium Bottle"
              className="w-[260px] md:w-[380px] h-auto drop-shadow-[0_25px_50px_rgba(6,182,212,0.2)] object-contain select-none"
            />
            {/* Minimal aesthetic stats hovering on the bottle */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -right-4 top-1/4 glass-panel border-white/10 px-4 py-2.5 rounded-2xl flex items-center gap-2 max-w-[140px] text-left shadow-xl"
            >
              <Leaf className="w-5 h-5 text-brand-green flex-shrink-0" />
              <div>
                <p className="text-[10px] uppercase font-bold text-brand-green tracking-wider">ECO FRIENDLY</p>
                <p className="text-xs text-white font-medium">Aluminium Packaging</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.0 }}
              className="absolute -left-6 bottom-1/4 glass-panel border-white/10 px-4 py-2.5 rounded-2xl flex items-center gap-2 max-w-[150px] text-left shadow-xl"
            >
              <Flame className="w-5 h-5 text-brand-blue flex-shrink-0" />
              <div>
                <p className="text-[10px] uppercase font-bold text-brand-blue tracking-wider">HYDRATION</p>
                <p className="text-xs text-white font-medium">Infused Electrolytes</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        onClick={handleScrollToFlavors}
      >
        <span className="text-[10px] tracking-widest text-slate-400 font-bold uppercase">SCROLL TO DRIP</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-slate-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
