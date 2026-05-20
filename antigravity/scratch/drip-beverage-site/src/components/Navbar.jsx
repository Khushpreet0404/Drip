import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { name: 'Mission', href: '#mission' },
  { name: 'Flavors', href: '#flavors' },
  { name: 'Why Aluminium', href: '#why-aluminium' },
  { name: 'Wellness', href: '#wellness' },
  { name: 'Partners', href: '#partners' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? 'py-4 glass-panel shadow-lg border-b border-white/5' 
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a 
            href="#" 
            onClick={(e) => handleScrollToSection(e, '#')}
            className="flex items-center gap-2 text-2xl font-bold tracking-widest font-display text-white"
          >
            DRIP<span className="text-brand-blue">.</span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollToSection(e, link.href)}
                className="text-sm font-medium tracking-wide text-slate-300 hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#partners"
              onClick={(e) => handleScrollToSection(e, '#partners')}
              className="text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white transition-colors duration-200 px-4 py-2 border border-white/10 rounded-full hover:border-white/30"
            >
              Wholesale
            </a>
            <a
              href="#flavors"
              onClick={(e) => handleScrollToSection(e, '#flavors')}
              className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal bg-white px-5 py-2.5 rounded-full hover:bg-slate-200 transition-all duration-200 shadow-md hover:scale-[1.02] flex items-center gap-1"
            >
              Buy Now
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <a
              href="#flavors"
              onClick={(e) => handleScrollToSection(e, '#flavors')}
              className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal bg-white px-4 py-2 rounded-full hover:bg-slate-200 transition-colors"
            >
              Buy
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[73px] left-0 w-full z-40 glass-panel border-b border-white/5 md:hidden overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollToSection(e, link.href)}
                  className="text-lg font-medium tracking-wide text-slate-300 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-white/10" />
              <div className="flex flex-col gap-4">
                <a
                  href="#partners"
                  onClick={(e) => handleScrollToSection(e, '#partners')}
                  className="text-sm font-semibold uppercase tracking-wider text-slate-300 py-3 border border-white/10 rounded-full"
                >
                  Partner With Us
                </a>
                <a
                  href="#flavors"
                  onClick={(e) => handleScrollToSection(e, '#flavors')}
                  className="text-sm font-semibold uppercase tracking-wider text-brand-charcoal bg-white py-3 rounded-full flex justify-center items-center gap-1"
                >
                  Buy Now
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
