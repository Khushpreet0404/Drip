import React from 'react';
import { motion } from 'framer-motion';
import { ThermometerSnowflake, RefreshCw, Sparkles, HelpCircle, HardHat } from 'lucide-react';

const reasons = [
  {
    icon: RefreshCw,
    title: 'Infinitely Recyclable',
    desc: 'Unlike plastics which degrade and eventually end up as trash, aluminium is recycled in a true closed-loop. 75% of all aluminium ever produced is still in use today.',
    badge: 'Loop System',
    accent: 'text-brand-green border-brand-green/20 bg-brand-green/5'
  },
  {
    icon: ThermometerSnowflake,
    title: 'Instant Temperature Chill',
    desc: 'Aluminium possesses superior thermal conductivity, allowing your beverages to chill at twice the speed of standard glass or double-wall plastic.',
    badge: 'Thermodynamics',
    accent: 'text-brand-blue border-brand-blue/20 bg-brand-blue/5'
  },
  {
    icon: Sparkles,
    title: 'Pristine Taste Protection',
    desc: 'Aluminium acts as a total physical barrier against light, oxygen, and moisture, preventing flavor degradation and ensuring your drink tastes exactly as bottled.',
    badge: 'Pure Flavor',
    accent: 'text-yellow-400 border-yellow-500/20 bg-yellow-500/5'
  },
  {
    icon: HardHat,
    title: 'Built for Reusability',
    desc: 'Our high-grade structural bottle design is thick, rigid, and resistant to denting. Refill it, wash it, and take it on your next adventure.',
    badge: 'Refillable',
    accent: 'text-purple-400 border-purple-500/20 bg-purple-500/5'
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function WhyAluminium() {
  return (
    <section id="why-aluminium" className="py-24 relative overflow-hidden bg-brand-charcoal-light border-y border-white/5">
      {/* Background visual element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-slate-500/[0.02] rounded-full blur-[100px] rotate-45 -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green">THE MATERIAL OF THE FUTURE</span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-white mt-3 mb-6">
            Why Aluminium?
          </h2>
          <p className="text-slate-400 font-light leading-relaxed">
            Plastics take 450 years to degrade, contaminating food and water supplies. Aluminium is cleaner, colder, and returns to the shelf in as little as 60 days after recycling.
          </p>
        </div>

        {/* Infographics Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="glass-panel border-white/5 p-8 rounded-3xl relative overflow-hidden group hover:border-white/10 transition-colors duration-300"
              >
                {/* Accent glow on card hover */}
                <div className="absolute inset-0 bg-white/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="flex flex-col sm:flex-row gap-6 items-start relative z-10">
                  {/* Icon wrapper */}
                  <div className={`p-4 rounded-2xl flex-shrink-0 border ${item.accent}`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Copy */}
                  <div>
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="font-display font-bold text-white text-lg md:text-xl">
                        {item.title}
                      </h3>
                      <span className={`text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${item.accent}`}>
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-slate-400 font-light text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Closing Aluminium Facts Strip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 glass-panel border-white/5 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center flex-shrink-0">
              <HelpCircle className="w-6 h-6 text-brand-blue" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-white text-base">Did you know?</h4>
              <p className="text-slate-400 text-sm font-light mt-0.5 leading-relaxed">
                Recycling aluminium consumes 95% less energy than producing new raw metals.
              </p>
            </div>
          </div>
          <a
            href="#partners"
            className="px-6 py-3 bg-white text-brand-charcoal text-xs font-bold uppercase tracking-wider rounded-full hover:bg-slate-200 transition-all flex items-center gap-2 flex-shrink-0 hover:scale-[1.02]"
          >
            Join Our Mission
          </a>
        </motion.div>

      </div>
    </section>
  );
}
