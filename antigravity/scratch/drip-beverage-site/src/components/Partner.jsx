import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, CheckCircle2, ArrowRight, Loader } from 'lucide-react';

export default function Partner() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessName: '',
    location: '',
    type: 'retail',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Mock API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        businessName: '',
        location: '',
        type: 'retail',
        message: ''
      });
    }, 1800);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="partners" className="py-24 relative overflow-hidden bg-brand-charcoal">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-brand-blue/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Partnership Copywriting */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">WHOLESALE & DISTRIBUTION</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-3 mb-6">
              Partner With DRIP.
            </h2>
            <p className="text-slate-300 font-light leading-relaxed mb-8">
              We collaborate with premier gyms, boutique wellness studios, premium grocers, offices, and distributors to supply plastic-free functional hydration. 
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center flex-shrink-0 text-brand-green">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white text-sm">Direct Wholesale Access</h4>
                  <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">Get access to custom batch pricing, POS marketing materials, and flexible shipping terms.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center flex-shrink-0 text-brand-blue">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white text-sm">Brand Alignment</h4>
                  <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">Align your business with a zero-plastic mission that modern, health-conscious consumers search for.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Inquiry Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel border-white/5 p-8 md:p-10 rounded-3xl relative"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <h3 className="font-display font-bold text-white text-xl mb-4">Inquiry Form</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Elena Winters"
                        className="px-4 py-3 bg-white/5 border border-white/5 focus:border-brand-blue/40 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Business Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="elena@company.com"
                        className="px-4 py-3 bg-white/5 border border-white/5 focus:border-brand-blue/40 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Business Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Company / Gym Name</label>
                      <input
                        type="text"
                        name="businessName"
                        required
                        value={formData.businessName}
                        onChange={handleChange}
                        placeholder="Apex Wellness Studio"
                        className="px-4 py-3 bg-white/5 border border-white/5 focus:border-brand-blue/40 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Location */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Operating Location</label>
                      <input
                        type="text"
                        name="location"
                        required
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Los Angeles, CA"
                        className="px-4 py-3 bg-white/5 border border-white/5 focus:border-brand-blue/40 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Partnership Type */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Partner Type</label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className="px-4 py-3 bg-white/5 border border-white/5 focus:border-brand-blue/40 rounded-xl text-sm text-white focus:outline-none transition-colors cursor-pointer select-element"
                    >
                      <option value="retail" className="bg-brand-charcoal text-white">Retail / Cafe</option>
                      <option value="gym" className="bg-brand-charcoal text-white">Gym / Fitness Studio</option>
                      <option value="corporate" className="bg-brand-charcoal text-white">Corporate Office</option>
                      <option value="distribution" className="bg-brand-charcoal text-white">Distributor</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Message</label>
                    <textarea
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your establishment and estimated monthly volume..."
                      className="px-4 py-3 bg-white/5 border border-white/5 focus:border-brand-blue/40 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-white text-brand-charcoal hover:bg-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader className="w-4 h-4 animate-spin" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Inquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.5, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", damping: 10 }}
                    className="w-16 h-16 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mb-6"
                  >
                    <CheckCircle2 className="w-10 h-10" />
                  </motion.div>
                  <h3 className="font-display font-bold text-white text-2xl mb-2">Inquiry Submitted!</h3>
                  <p className="text-slate-400 text-sm font-light max-w-sm leading-relaxed mb-8">
                    Thank you for reaching out to DRIP. Our wholesale relations officer will review your request and contact you within 24 business hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-full text-xs font-bold uppercase tracking-widest text-slate-300 transition-colors"
                  >
                    Send another inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>

      <style>{`
        /* Style dropdown options */
        select.select-element option {
          background-color: #080b11 !important;
          color: white !important;
        }
      `}</style>
    </section>
  );
}
