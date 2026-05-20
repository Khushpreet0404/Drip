import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const InstagramIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);


const testimonials = [
  {
    id: 1,
    quote: "DRIP changed my workout routine. It stays cold longer than any plastic bottle and looks incredibly sleek. I love knowing I am not adding to plastic pollution.",
    author: "Elena Rostova",
    role: "Pilates Instructor & Wellness Advocate",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120&auto=format&fit=crop"
  },
  {
    id: 2,
    quote: "As an athlete, hydration is critical. DRIP offers clean, balanced electrolytes with zero chemical aftertaste. Plus, the aluminium bottles are highly durable.",
    author: "Marcus Vance",
    role: "Professional Triathlete",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop"
  },
  {
    id: 3,
    quote: "Finally, a brand that takes circular sustainability seriously. Their closed-loop aluminium packaging sets a new benchmark for the beverage industry.",
    author: "Dr. Clara Winters",
    role: "Environmental Scientist & Author",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop"
  }
];

const instagramPosts = [
  {
    id: 1,
    imgUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=350&auto=format&fit=crop",
    likes: "2.4k"
  },
  {
    id: 2,
    imgUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=350&auto=format&fit=crop",
    likes: "1.8k"
  },
  {
    id: 3,
    imgUrl: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=350&auto=format&fit=crop",
    likes: "3.2k"
  },
  {
    id: 4,
    imgUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=350&auto=format&fit=crop",
    likes: "1.5k"
  }
];

export default function SocialProof() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 relative overflow-hidden bg-brand-charcoal-light border-b border-white/5">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-brand-green/5 rounded-full blur-[130px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Testimonials Slider */}
        <div className="max-w-4xl mx-auto mb-24 relative">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green">USER FEEDBACK</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mt-3">What People Say.</h2>
          </div>

          <div className="glass-panel border-white/5 p-8 md:p-12 rounded-3xl relative min-h-[300px] flex flex-col justify-between">
            <Quote className="absolute top-6 left-6 w-16 h-16 text-white/[0.02] pointer-events-none" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-6"
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-lg md:text-xl font-light text-slate-200 leading-relaxed italic">
                  "{testimonials[activeIndex].quote}"
                </p>

                {/* Profile */}
                <div className="flex items-center gap-4 mt-4">
                  <img
                    src={testimonials[activeIndex].avatar}
                    alt={testimonials[activeIndex].author}
                    className="w-12 h-12 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <h4 className="font-display font-bold text-white text-sm md:text-base">
                      {testimonials[activeIndex].author}
                    </h4>
                    <p className="text-slate-400 text-xs mt-0.5">
                      {testimonials[activeIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation */}
            <div className="flex items-center gap-3 justify-end mt-8 border-t border-white/5 pt-6">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-full border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/10 text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-full border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/10 text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Social media grid showcase */}
        <div>
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">COMMUNITY IN ACTION</span>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mt-3">Follow The Wave.</h3>
            <p className="text-slate-400 text-xs md:text-sm font-light mt-2 flex items-center justify-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <InstagramIcon className="w-4 h-4 text-brand-blue" />
              <span>@drip_hydration</span>
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {instagramPosts.map((post) => (
              <div
                key={post.id}
                className="relative group rounded-2xl overflow-hidden aspect-square shadow-lg"
              >
                {/* Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${post.imgUrl})` }}
                />

                {/* Dark Hover Mask */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center flex-col gap-2">
                  <InstagramIcon className="w-6 h-6 text-white" />
                  <span className="text-xs font-bold text-white tracking-widest uppercase">
                    {post.likes} Likes
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
