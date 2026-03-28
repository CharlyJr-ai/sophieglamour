'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const WHATSAPP = '237699027227'

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1920&q=90&fit=crop&crop=center"
          alt="Sophie Glamour"
          className="w-full h-full object-cover object-center scale-105"
          style={{ transform: 'scale(1.05)' }}
        />
        {/* Deep cinematic overlay */}
        <div className="absolute inset-0 bg-black/60" />
        {/* Subtle vignette */}
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)' }} />
      </div>

      {/* Content — centered editorial */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

        {/* Thin eyebrow line */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="h-px w-12 bg-gold/70" />
          <span className="text-gold/90 text-[11px] tracking-[0.3em] uppercase font-light">
            Bonapriso · Douala · Cameroun
          </span>
          <div className="h-px w-12 bg-gold/70" />
        </motion.div>

        {/* Main headline — oversized, editorial */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-display font-light text-white leading-[1.0] mb-6"
          style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)' }}
        >
          L&apos;art de
          <br />
          <em className="italic font-semibold text-gold">sublimer</em>
          <br />
          votre beauté
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/60 text-sm tracking-[0.15em] uppercase mb-12 font-light"
        >
          Détail · Précision · Excellence — depuis 10 ans
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/booking"
            className="inline-flex items-center gap-3 px-10 py-4 bg-white text-dark font-semibold text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-dark transition-all duration-300"
          >
            Prendre Rendez-vous
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-3 px-10 py-4 border border-white/40 text-white font-light text-xs tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-all duration-300"
          >
            Découvrir nos Services
          </Link>
        </motion.div>
      </div>

      {/* 10-ANS badge — bottom right */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-10 right-8 lg:right-14 hidden sm:flex flex-col items-center justify-center w-24 h-24 lg:w-28 lg:h-28 border border-gold/50 rounded-full"
        style={{ background: 'rgba(212,175,122,0.08)' }}
      >
        <div className="absolute inset-2 rounded-full border border-gold/20" />
        <span className="font-display text-3xl lg:text-4xl font-bold text-gold leading-none">10</span>
        <span className="text-gold/70 text-[9px] tracking-[0.2em] uppercase mt-0.5">ans</span>
      </motion.div>

      {/* Scroll line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  )
}
