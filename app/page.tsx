'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Upload, CheckCircle, ArrowRight } from 'lucide-react';

export default function LuxuryRugBrand() {
  const [formStatus, setFormStatus] = useState('idle');

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    setFormStatus('success');
    setTimeout(() => setFormStatus('idle'), 4000);
  };

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f4f4f4] font-sans selection:bg-[#0047FF] selection:text-white overflow-x-hidden">
      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full z-50 mix-blend-difference px-6 py-6 flex justify-between items-center">
        <div className="text-xl font-black tracking-tighter uppercase">
          Tazzrugs
        </div>
        <div className="hidden md:flex gap-8 text-sm font-bold tracking-widest uppercase">
          <a href="#gallery" className="hover:text-[#0047FF] transition-colors">
            Portfolio
          </a>
          <a href="#process" className="hover:text-[#0047FF] transition-colors">
            Process
          </a>
          <a href="#pricing" className="hover:text-[#0047FF] transition-colors">
            Pricing
          </a>
        </div>
        <a
          href="#order"
          className="text-sm font-bold tracking-widest uppercase border-b border-[#f4f4f4] pb-1 hover:text-[#0047FF] hover:border-[#0047FF] transition-colors"
        >
          Commission
        </a>
      </nav>

      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#0047FF] via-[#0a0a0a] to-[#0a0a0a]"></div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="z-10 max-w-4xl"
        >
          <motion.div
            variants={fadeUp}
            className="text-[#0047FF] text-xs md:text-sm font-bold tracking-[0.3em] uppercase mb-6"
          >
            Handcrafted Art. Not Mass-Produced Decor.
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8"
          >
            TURN YOUR IDEAS <br className="hidden md:block" /> INTO FLOOR ART.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light"
          >
            Premium handmade custom rugs designed for gamers, collectors,
            creators, and brands. Every piece is 1-of-1.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <a
              href="#order"
              className="bg-[#f4f4f4] text-[#0a0a0a] px-8 py-4 font-bold tracking-widest uppercase hover:bg-[#0047FF] hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
            >
              Start Custom Rug <ArrowRight size={18} />
            </a>
            <a
              href="#gallery"
              className="border border-[#f4f4f4] px-8 py-4 font-bold tracking-widest uppercase hover:bg-[#1a1a1a] transition-all duration-300"
            >
              View Portfolio
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 z-10 animate-bounce"
        >
          <ChevronDown size={32} className="text-gray-500" />
        </motion.div>
      </section>

      {/* 2. FEATURED RUGS GRID (PORTFOLIO) */}
      <section id="gallery" className="py-24 px-4 md:px-12 bg-[#0d0d0d]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-7xl mx-auto"
        >
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">
              The Archives
            </h2>
            <div className="hidden md:block text-sm text-gray-500 uppercase tracking-widest">
              Select Works
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Grid Item 1 */}
            <div className="group relative aspect-square overflow-hidden bg-[#1a1a1a] cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80"
                alt="Anime Rug"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-100"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[#0047FF] text-xs font-bold tracking-widest uppercase">
                  01 / Anime
                </span>
                <span className="text-2xl font-bold">Cyberpunk Portrait</span>
              </div>
            </div>
            {/* Grid Item 2 */}
            <div className="group relative aspect-square overflow-hidden bg-[#1a1a1a] cursor-pointer md:col-span-2 lg:col-span-1">
              <img
                src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80"
                alt="Gaming Rug"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-100"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[#0047FF] text-xs font-bold tracking-widest uppercase">
                  02 / Gaming
                </span>
                <span className="text-2xl font-bold">Console Setup Mat</span>
              </div>
            </div>
            {/* Grid Item 3 */}
            <div className="group relative aspect-[4/5] md:aspect-square overflow-hidden bg-[#1a1a1a] cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
                alt="Streetwear Logo"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-100"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[#0047FF] text-xs font-bold tracking-widest uppercase">
                  03 / Brand Logo
                </span>
                <span className="text-2xl font-bold">Hypebeast Custom</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section
        id="process"
        className="py-32 px-4 md:px-12 border-t border-[#1a1a1a]"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-7xl mx-auto"
        >
          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-16 text-center"
          >
            How We Build It
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                num: '01',
                title: 'Submit Vision',
                desc: 'Upload your reference art, logo, or sketch. We review the complexity and quote the piece.',
              },
              {
                num: '02',
                title: 'The Tufting',
                desc: 'We stretch 260gsm primary backing and meticulously tuft your design using premium acrylic or NZ wool.',
              },
              {
                num: '03',
                title: 'Carving & Delivery',
                desc: 'Every color line is precision-carved with clippers for a clean 3D pop before final backing and shipping.',
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="relative p-8 bg-[#0d0d0d] border border-[#1a1a1a] hover:border-[#0047FF] transition-colors duration-300"
              >
                <div className="text-5xl font-black text-[#1a1a1a] absolute top-4 right-4">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold uppercase mb-4 relative z-10">
                  {step.title}
                </h3>
                <p className="text-gray-400 relative z-10 font-light">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 4. PRICING */}
      <section id="pricing" className="py-24 px-4 md:px-12 bg-[#0a0a0a]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-5xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
            Investment
          </h2>
          <p className="text-gray-400 mb-16">
            Every piece is handmade and quoted individually based on detail,
            size, and material.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              { size: 'Small', dim: 'Up to 2x2 FT', price: '$150+' },
              { size: 'Medium', dim: 'Up to 3x3 FT', price: '$275+' },
              { size: 'Large', dim: 'Up to 5x5 FT', price: '$450+' },
            ].map((tier, i) => (
              <div
                key={i}
                className="p-8 border border-[#1a1a1a] flex flex-col justify-between h-48 hover:bg-[#1a1a1a] transition-colors"
              >
                <div>
                  <div className="font-bold text-xl uppercase">{tier.size}</div>
                  <div className="text-gray-500 text-sm tracking-widest uppercase mt-1">
                    {tier.dim}
                  </div>
                </div>
                <div className="text-[#0047FF] font-black text-3xl">
                  {tier.price}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 5. CUSTOM ORDER INTAKE SYSTEM */}
      <section
        id="order"
        className="py-32 px-4 md:px-12 bg-[#0d0d0d] border-t border-[#1a1a1a]"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-4xl mx-auto"
        >
          <div className="mb-12">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-[#0047FF]">
              Initialize Order
            </h2>
            <p className="text-gray-400 mt-4 text-lg font-light">
              Lock in your design slot. Tell us about your vision below.
            </p>
          </div>

          <form onSubmit={handleOrderSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest uppercase text-gray-400">
                  Name / Handle
                </label>
                <input
                  type="text"
                  required
                  className="bg-transparent border-b border-[#333] py-3 focus:outline-none focus:border-[#0047FF] transition-colors font-light placeholder-gray-700"
                  placeholder="Your IG or Name"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest uppercase text-gray-400">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  className="bg-transparent border-b border-[#333] py-3 focus:outline-none focus:border-[#0047FF] transition-colors font-light placeholder-gray-700"
                  placeholder="you@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest uppercase text-gray-400">
                  Est. Size (Feet)
                </label>
                <select className="bg-transparent border-b border-[#333] py-3 focus:outline-none focus:border-[#0047FF] text-[#f4f4f4] transition-colors font-light appearance-none">
                  <option className="bg-[#0a0a0a]">Small (Under 2x2')</option>
                  <option className="bg-[#0a0a0a]">Medium (2x2' - 3x3')</option>
                  <option className="bg-[#0a0a0a]">Large (3x3' - 5x5')</option>
                  <option className="bg-[#0a0a0a]">Massive (Over 5x5')</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest uppercase text-gray-400">
                  Intended Use
                </label>
                <select className="bg-transparent border-b border-[#333] py-3 focus:outline-none focus:border-[#0047FF] text-[#f4f4f4] transition-colors font-light appearance-none">
                  <option className="bg-[#0a0a0a]">Floor Rug</option>
                  <option className="bg-[#0a0a0a]">Wall Hanging Art</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-widest uppercase text-gray-400">
                Design Details
              </label>
              <textarea
                rows={3}
                required
                className="bg-transparent border-b border-[#333] py-3 focus:outline-none focus:border-[#0047FF] transition-colors font-light placeholder-gray-700 resize-none"
                placeholder="Describe the character, logo, colors, or vibe..."
              ></textarea>
            </div>

            <div className="border border-dashed border-[#333] p-8 text-center flex flex-col items-center justify-center gap-4 hover:border-[#0047FF] transition-colors cursor-pointer group bg-[#0a0a0a]">
              <Upload
                className="text-gray-500 group-hover:text-[#0047FF] transition-colors"
                size={28}
              />
              <div>
                <div className="font-bold uppercase tracking-widest text-sm">
                  Upload Reference Image
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  PNG, JPG, or PDF up to 10MB
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={formStatus === 'success'}
              className="w-full bg-[#f4f4f4] text-[#0a0a0a] py-5 font-black tracking-widest uppercase hover:bg-[#0047FF] hover:text-white transition-all duration-300 disabled:bg-[#1a1a1a] disabled:text-gray-500 flex items-center justify-center gap-3"
            >
              {formStatus === 'success' ? (
                <>
                  <CheckCircle size={20} /> Request Received
                </>
              ) : (
                'Submit Commission'
              )}
            </button>
          </form>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-4 text-center border-t border-[#1a1a1a] bg-[#0a0a0a]">
        <div className="text-3xl font-black tracking-tighter uppercase text-gray-800 mb-6">
          Tazzrugs
        </div>
        <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">
          © 2026 Tazzrugs Studio. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
