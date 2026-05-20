import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Heart, Eye } from 'lucide-react';
import bottleImage from '../assets/drip_bottle_render.png';

const flavors = [
  {
    id: 1,
    name: 'Pure Hydration',
    tagline: 'Clean. Balanced. Essential.',
    bgColor: 'from-cyan-950/40 to-slate-900',
    accentColor: 'text-brand-blue',
    borderColor: 'group-hover:border-cyan-500/30',
    glowColor: 'bg-brand-blue/15',
    description: 'Pristine electrolyte-infused water designed for fast cellular hydration and muscle support.',
    ingredients: ['Purified Water', 'Potassium Citrate', 'Magnesium Chloride', 'Calcium Carbonate', 'Zinc Sulfate'],
    benefits: ['Zero Calories', 'Rapid Hydration', 'Essential Minerals', 'pH Balanced']
  },
  {
    id: 2,
    name: 'Lime Mint Sparkle',
    tagline: 'Zesty. Cool. Energizing.',
    bgColor: 'from-emerald-950/40 to-slate-900',
    accentColor: 'text-brand-green',
    borderColor: 'group-hover:border-emerald-500/30',
    glowColor: 'bg-brand-green/15',
    description: 'Lightly carbonated water with real organic cold-pressed key lime and wild spearmint extracts.',
    ingredients: ['Carbonated Water', 'Organic Cold-Pressed Lime Juice', 'Organic Mint Extract', 'Natural Himalayan Salt', 'Electrolytes'],
    benefits: ['Zero Added Sugars', 'Refreshing Zesty Bite', 'Digestive Comfort', 'Anti-inflammatory']
  },
  {
    id: 3,
    name: 'Wild Berry Fusion',
    tagline: 'Sweet. Bold. Antioxidant-rich.',
    bgColor: 'from-purple-950/40 to-slate-900',
    accentColor: 'text-purple-400',
    borderColor: 'group-hover:border-purple-500/30',
    glowColor: 'bg-purple-500/15',
    description: 'Rich blend of antioxidant wild berries and purified functional water for cognitive health.',
    ingredients: ['Purified Water', 'Organic Blueberry Essence', 'Organic Blackberry Puree', 'Vitamin B Complex (B6, B12)', 'Organic Stevia Leaf'],
    benefits: ['Antioxidant Support', 'Cognitive Clarity', 'No Crash Energy', 'Vitamins B6 & B12']
  },
  {
    id: 4,
    name: 'Citrus L-Theanine',
    tagline: 'Bright. Calming. Focused.',
    bgColor: 'from-amber-950/40 to-slate-900',
    accentColor: 'text-amber-400',
    borderColor: 'group-hover:border-amber-500/30',
    glowColor: 'bg-amber-500/15',
    description: 'Crisp blood orange and Meyer lemon infusion combined with organic L-Theanine to keep you calm and focused.',
    ingredients: ['Carbonated Water', 'Organic Meyer Lemon Extract', 'Organic Blood Orange Essence', 'Organic L-Theanine (100mg)', 'Electrolytes'],
    benefits: ['Jitter-Free Focus', 'Stress Reduction', 'Immunity Boost', 'Refreshing Citrus Bite']
  }
];

export default function Products() {
  const [activeDetails, setActiveDetails] = useState(null);

  return (
    <section id="flavors" className="py-24 relative overflow-hidden bg-brand-charcoal">
      {/* Background blobs */}
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-brand-blue/5 rounded-full blur-[150px] -z-10" />
      <div className="absolute bottom-1/3 left-0 w-[450px] h-[450px] bg-brand-green/5 rounded-full blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">PRODUCT CATALOGUE</span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-white mt-3 mb-6">
            Functional Flavors.
          </h2>
          <p className="text-slate-400 font-light leading-relaxed">
            No sugar, no chemicals, no plastic. Just pure refreshments packaged in custom-crafted cold-locking aluminium bottles. Click a flavor to reveal its cellular profiles.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {flavors.map((flavor) => {
            const isFlipped = activeDetails === flavor.id;

            return (
              <div 
                key={flavor.id} 
                className="relative h-[480px] w-full perspective group"
              >
                <motion.div
                  className="w-full h-full relative preserve-3d duration-500"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  {/* FRONT OF THE CARD */}
                  <div className={`absolute inset-0 w-full h-full backface-hidden glass-panel rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 border border-white/5 ${flavor.borderColor} bg-gradient-to-b ${flavor.bgColor}`}>
                    
                    {/* Glow backdrop behind bottle */}
                    <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full blur-[40px] -z-10 ${flavor.glowColor} group-hover:scale-125 transition-transform duration-500`} />

                    {/* Badge & Info */}
                    <div className="flex justify-between items-start">
                      <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full bg-white/5 ${flavor.accentColor}`}>
                        Organic
                      </span>
                      <button 
                        onClick={() => setActiveDetails(flavor.id)}
                        className="p-1.5 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 text-slate-300 hover:text-white transition-all"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Bottle Render */}
                    <div className="h-64 flex justify-center items-center relative py-4">
                      <motion.img
                        src={bottleImage}
                        alt={flavor.name}
                        className="h-full object-contain drop-shadow-[0_15px_30px_rgba(255,255,255,0.05)] group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Details and Title */}
                    <div>
                      <p className="text-slate-400 text-xs font-light tracking-wide mb-1">{flavor.tagline}</p>
                      <h3 className="font-display font-bold text-white text-xl">{flavor.name}</h3>
                      <button
                        onClick={() => setActiveDetails(flavor.id)}
                        className="w-full mt-4 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-slate-300 border-t border-white/5 pt-4 group-hover:text-white transition-colors"
                      >
                        <span>Ingredients & Benefits</span>
                        <Plus className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:rotate-90 transition-all duration-300" />
                      </button>
                    </div>
                  </div>

                  {/* BACK OF THE CARD */}
                  <div className="absolute inset-0 w-full h-full backface-hidden glass-panel rounded-3xl p-6 flex flex-col justify-between border border-white/10 bg-slate-950/90 [transform:rotateY(180deg)]">
                    
                    {/* Close button */}
                    <div className="flex justify-between items-center pb-3 border-b border-white/5">
                      <span className={`text-xs font-bold tracking-wide font-display ${flavor.accentColor}`}>
                        {flavor.name}
                      </span>
                      <button
                        onClick={() => setActiveDetails(null)}
                        className="p-1 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Description */}
                    <p className="text-slate-300 text-xs font-light leading-relaxed my-3">
                      {flavor.description}
                    </p>

                    {/* Ingredients list */}
                    <div>
                      <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-2">Key Ingredients</p>
                      <div className="flex flex-wrap gap-1.5">
                        {flavor.ingredients.map((ing, idx) => (
                          <span key={idx} className="text-[10px] bg-white/5 px-2 py-1 rounded text-slate-300 border border-white/5">
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Benefits list */}
                    <div className="mt-4 mb-2">
                      <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-2">Cellular Benefits</p>
                      <ul className="space-y-1.5">
                        {flavor.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xs font-light text-slate-200">
                            <span className="w-1 h-1 rounded-full bg-brand-green" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA Buy Now button */}
                    <a
                      href="#partners"
                      onClick={() => setActiveDetails(null)}
                      className="w-full py-3 bg-white hover:bg-slate-200 text-brand-charcoal text-center text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-200"
                    >
                      Inquire Wholesale
                    </a>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Global Catalog Disclaimer CTA */}
        <div className="mt-16 text-center">
          <p className="text-slate-400 text-sm font-light mb-4">
            Looking to carry DRIP products in your establishment?
          </p>
          <a
            href="#partners"
            className="inline-flex items-center gap-2 text-brand-blue text-sm font-semibold tracking-wider uppercase hover:text-cyan-400 transition-colors"
          >
            <span>Request customized pricing packages</span>
            <Plus className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Embedded CSS for 3D card flips */}
      <style>{`
        .perspective {
          perspective: 1200px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
      `}</style>
    </section>
  );
}
