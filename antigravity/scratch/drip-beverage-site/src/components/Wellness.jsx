import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Briefcase, Plane, Compass } from 'lucide-react';

const activities = [
  {
    icon: Dumbbell,
    title: 'Peak Fitness',
    scenario: 'Gym & Athletics',
    desc: 'Rapid electrolyte absorption aids muscle contractions and accelerates post-workout recovery.',
    imgUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop'
  },
  {
    icon: Briefcase,
    title: 'Mental Clarity',
    scenario: 'Office & Focus',
    desc: 'Stay sharp, focused, and fatigue-free during long work sessions with steady chemical-free hydration.',
    imgUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop'
  },
  {
    icon: Plane,
    title: 'Travel Companion',
    scenario: 'Transit & Flight',
    desc: 'The durable, leak-proof design easily slides into backpacks, preserving chill during long journeys.',
    imgUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=600&auto=format&fit=crop'
  },
  {
    icon: Compass,
    title: 'Outdoor Resilience',
    scenario: 'Adventure & Explore',
    desc: 'Tough, drop-resistant aluminium bottles keep your water cold in the wilderness without leaving plastic trails.',
    imgUrl: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=600&auto=format&fit=crop'
  }
];

export default function Wellness() {
  return (
    <section id="wellness" className="py-24 relative overflow-hidden bg-brand-charcoal">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-brand-blue/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">ACTIVE WELLNESS</span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-white mt-3 mb-6">
            Hydrated for Life.
          </h2>
          <p className="text-slate-400 font-light leading-relaxed">
            Your body requires balanced hydration, whether you are crushing a workout, managing a boardroom, boarding a plane, or climbing a mountain.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {activities.map((act, idx) => {
            const Icon = act.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative h-[380px] rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-end"
              >
                {/* Background Image with overlay */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: `url(${act.imgUrl})` }}
                />
                
                {/* Dark overlay gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/50 to-transparent group-hover:via-brand-charcoal/30 transition-all duration-300" />
                
                {/* Hover blue/green overlay highlights */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Content Panel */}
                <div className="relative z-10 p-6 flex flex-col gap-3">
                  {/* Floating Icon */}
                  <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10 self-start group-hover:bg-brand-blue/20 group-hover:border-brand-blue/20 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  
                  <div>
                    <span className="text-[10px] uppercase font-bold text-brand-blue tracking-widest">
                      {act.scenario}
                    </span>
                    <h3 className="font-display font-bold text-white text-lg mt-0.5 mb-1.5">
                      {act.title}
                    </h3>
                    <p className="text-slate-300 text-xs font-light leading-relaxed opacity-90 group-hover:opacity-100">
                      {act.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Brand Statement banner */}
        <div className="mt-20 glass-panel border-white/5 rounded-3xl p-10 flex flex-col lg:flex-row items-center gap-10">
          <div className="lg:w-2/3">
            <h3 className="font-display font-bold text-white text-2xl mb-4">
              Modern Lifestyle, Sustainable Choices.
            </h3>
            <p className="text-slate-400 font-light text-sm leading-relaxed">
              Choosing eco-friendly products doesn't mean sacrificing performance or aesthetics. DRIP fits seamlessly into active routines, proving that high design and healthy hydration are not mutually exclusive.
            </p>
          </div>
          <div className="lg:w-1/3 flex justify-center lg:justify-end w-full">
            <a
              href="#flavors"
              className="w-full sm:w-auto text-center px-8 py-4 bg-white text-brand-charcoal text-xs font-bold uppercase tracking-wider rounded-full hover:bg-slate-200 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              Explore the Range
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
