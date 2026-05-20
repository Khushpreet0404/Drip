import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShieldCheck, Recycle, Trash2, Globe } from 'lucide-react';

function StatCounter({ target, duration = 2, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(target, 10);
    if (start === end) return;

    let totalMiliseconds = duration * 1000;
    let incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
    
    let timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  // Format big numbers with commas
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\n))/g, ",");
  };

  return (
    <span ref={ref} className="font-display font-bold text-4xl md:text-5xl text-white">
      {prefix}{formatNumber(count)}{suffix}
    </span>
  );
}

export default function Mission() {
  return (
    <section id="mission" className="py-24 relative overflow-hidden bg-brand-charcoal border-t border-white/5">
      {/* Background radial overlay */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-brand-green/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Mission Copy */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green">OUR CORE VALUES</span>
            <h2 className="text-3xl md:text-5xl font-bold font-display text-white mt-3 mb-6 leading-tight">
              Killing Plastic. <br className="hidden md:inline" />
              Sustaining Life.
            </h2>
            <p className="text-slate-300 leading-relaxed font-light mb-6">
              Every piece of plastic ever created still exists somewhere on our planet. That's why DRIP made a permanent choice: we never bottle our beverages in plastic. We use high-grade aluminium that cools in minutes, keeps flavor pristine, and is infinitely recyclable. 
            </p>
            <p className="text-slate-300 leading-relaxed font-light">
              By choosing DRIP, you choose a functional drink packed with clean hydration, electrolytes, and zero toxins—packaged with total environmental integrity.
            </p>
          </motion.div>

          {/* Core Values grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-panel border-white/5 p-6 rounded-3xl"
            >
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-4">
                <Trash2 className="w-6 h-6 text-brand-green" />
              </div>
              <h3 className="font-display font-semibold text-white text-lg mb-2">Zero Plastic Waste</h3>
              <p className="text-slate-400 text-sm font-light leading-relaxed">
                We eliminate single-use plastics from your everyday hydration routines.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-panel border-white/5 p-6 rounded-3xl"
            >
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-4">
                <Recycle className="w-6 h-6 text-brand-blue" />
              </div>
              <h3 className="font-display font-semibold text-white text-lg mb-2">Infinitely Recyclable</h3>
              <p className="text-slate-400 text-sm font-light leading-relaxed">
                Aluminium is recycled forever without losing any strength or chemical purity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-panel border-white/5 p-6 rounded-3xl"
            >
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6 text-brand-blue" />
              </div>
              <h3 className="font-display font-semibold text-white text-lg mb-2">Toxin-Free Design</h3>
              <p className="text-slate-400 text-sm font-light leading-relaxed">
                BPA-free high-grade lining protects taste integrity and your biological health.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass-panel border-white/5 p-6 rounded-3xl"
            >
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-brand-green" />
              </div>
              <h3 className="font-display font-semibold text-white text-lg mb-2">Carbon Efficiency</h3>
              <p className="text-slate-400 text-sm font-light leading-relaxed">
                Lighter transport weight than heavy glass bottles, reducing global carbon costs.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Stats segment */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-white/5 py-12 text-center">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-center text-gradient-green">
              <StatCounter target="15428900" suffix="+" />
            </div>
            <p className="text-slate-400 font-medium text-sm uppercase tracking-wider">Plastic Bottles Replaced</p>
          </div>
          <div className="flex flex-col gap-2 border-y md:border-y-0 md:border-x border-white/5 py-6 md:py-0">
            <div className="flex items-center justify-center text-gradient-blue">
              <StatCounter target="100" suffix="%" />
            </div>
            <p className="text-slate-400 font-medium text-sm uppercase tracking-wider">Circular Recyclability</p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-center text-white">
              <StatCounter target="49" prefix="0." suffix="s" duration={1} />
            </div>
            <p className="text-slate-400 font-medium text-sm uppercase tracking-wider">Average Chill Time (mins)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
