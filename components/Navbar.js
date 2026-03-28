'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Forfaits', href: '/forfaits' },
  { label: 'Galerie', href: '/gallery' },
  { label: 'À Propos', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  const navBg = scrolled || !isHome
    ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gold/20'
    : 'bg-transparent'

  const textColor = scrolled || !isHome ? 'text-dark-soft' : 'text-white'
  const logoColor = scrolled || !isHome ? 'text-primary' : 'text-white'

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">

          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className={`font-display text-2xl font-semibold tracking-wider transition-colors duration-300 ${logoColor}`}>
              Sophie Glamour
            </span>
            <span className={`text-[10px] tracking-ultra uppercase transition-colors duration-300 ${scrolled || !isHome ? 'text-gold' : 'text-gold-light'}`}>
              Institut de Beauté · Douala
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 relative group ${textColor}
                  ${pathname === link.href ? 'opacity-100' : 'opacity-75 hover:opacity-100'}`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300
                  ${pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </Link>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/booking"
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold tracking-wide rounded-none hover:bg-primary-dark transition-colors duration-200 uppercase"
            >
              Prendre RDV
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              className={`lg:hidden flex flex-col justify-center gap-1.5 w-8 h-8 ${textColor}`}
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="block h-px w-7 bg-current transition-transform origin-center"
                style={{ display: 'block' }}
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block h-px w-7 bg-current"
                style={{ display: 'block' }}
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="block h-px w-7 bg-current transition-transform origin-center"
                style={{ display: 'block' }}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-white border-t border-gold/20 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    className={`block font-display text-xl font-medium text-dark-soft hover:text-primary transition-colors
                      ${pathname === link.href ? 'text-primary' : ''}`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/booking"
                className="mt-2 inline-flex justify-center items-center px-6 py-3 bg-primary text-white font-semibold tracking-wide text-sm uppercase hover:bg-primary-dark transition-colors"
              >
                Prendre Rendez-vous
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
