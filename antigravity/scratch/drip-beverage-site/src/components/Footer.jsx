import React, { useState } from 'react';
import { Compass, Send, Check } from 'lucide-react';

const InstagramIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);


export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-brand-charcoal border-t border-white/5 pt-20 pb-12 relative overflow-hidden">
      {/* Background visual overlay */}
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-blue/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand block */}
          <div className="flex flex-col gap-6">
            <a 
              href="#" 
              onClick={(e) => handleScrollToSection(e, '#')}
              className="text-2xl font-bold tracking-widest font-display text-white"
            >
              DRIP<span className="text-brand-blue">.</span>
            </a>
            <p className="text-slate-400 text-xs font-light leading-relaxed">
              We package clean, refreshing functional water in infinitely recyclable premium aluminium bottles. Killing plastic, promoting wellness.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/10 transition-colors">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/10 transition-colors">
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/10 transition-colors">
                <Compass className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="#mission" 
                  onClick={(e) => handleScrollToSection(e, '#mission')}
                  className="text-slate-400 hover:text-white text-xs font-light transition-colors"
                >
                  Our Mission
                </a>
              </li>
              <li>
                <a 
                  href="#flavors" 
                  onClick={(e) => handleScrollToSection(e, '#flavors')}
                  className="text-slate-400 hover:text-white text-xs font-light transition-colors"
                >
                  Flavors
                </a>
              </li>
              <li>
                <a 
                  href="#why-aluminium" 
                  onClick={(e) => handleScrollToSection(e, '#why-aluminium')}
                  className="text-slate-400 hover:text-white text-xs font-light transition-colors"
                >
                  Why Aluminium
                </a>
              </li>
              <li>
                <a 
                  href="#wellness" 
                  onClick={(e) => handleScrollToSection(e, '#wellness')}
                  className="text-slate-400 hover:text-white text-xs font-light transition-colors"
                >
                  Active Wellness
                </a>
              </li>
              <li>
                <a 
                  href="#partners" 
                  onClick={(e) => handleScrollToSection(e, '#partners')}
                  className="text-slate-400 hover:text-white text-xs font-light transition-colors"
                >
                  Wholesale Partners
                </a>
              </li>
            </ul>
          </div>

          {/* Sustainability declaration */}
          <div>
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest mb-6">Sustainability</h4>
            <p className="text-slate-400 text-xs font-light leading-relaxed">
              DRIP is committed to active environmental change. 100% of our products are packaged in premium, toxin-free aluminium bottles made with solar-powered production facilities. We offset 100% of our supply shipping carbon outputs.
            </p>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest mb-6">Stay Infused</h4>
            <p className="text-slate-400 text-xs font-light leading-relaxed mb-4">
              Subscribe to get product drops, ecological stats, and wholesale discount packages.
            </p>
            <form onSubmit={handleSubscribe} className="relative flex items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@address.com"
                className="w-full px-4 py-3 bg-white/5 border border-white/5 focus:border-brand-blue/40 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 p-1.5 rounded-lg bg-white text-brand-charcoal hover:bg-slate-200 transition-colors"
              >
                {subscribed ? <Check className="w-3.5 h-3.5 text-brand-green" /> : <Send className="w-3.5 h-3.5" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-brand-green text-[10px] mt-2 font-bold tracking-wide uppercase">
                Success! Welcome to DRIP.
              </p>
            )}
          </div>

        </div>

        {/* Lower footer copyright */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-[10px] font-light">
            © {new Date().getFullYear()} DRIP Beverages. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-slate-300 text-[10px] font-light transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 text-[10px] font-light transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 text-[10px] font-light transition-colors">Distributor Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
