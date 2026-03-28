'use client'

import { useState } from 'react'
import GalleryGrid from '@/components/GalleryGrid'
import Link from 'next/link'

const categories = ['Tout', 'Coiffure', 'Onglerie', 'Soins', 'Maquillage']

const allImages = [
  { src: 'https://images.unsplash.com/photo-1580618432251-4a1e5f53bd02?w=600&q=80&fit=crop', label: 'Tresses africaines', category: 'Coiffure', alt: 'Box braids tresses africaines' },
  { src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop', label: 'Nail Art', category: 'Onglerie', alt: 'Nail art coloré' },
  { src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&fit=crop', label: 'Coiffure femme', category: 'Coiffure', alt: 'Coiffure femme élégante' },
  { src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&fit=crop', label: 'Soin visage', category: 'Soins', alt: 'Soin du visage hydratant' },
  { src: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&q=80&fit=crop', label: 'Coloration', category: 'Coiffure', alt: 'Coloration cheveux professionnelle' },
  { src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80&fit=crop', label: 'Maquillage', category: 'Maquillage', alt: 'Maquillage beauté' },
  { src: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=600&q=80&fit=crop', label: 'Manucure', category: 'Onglerie', alt: 'Manucure gel brillant' },
  { src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80&fit=crop', label: 'Salon', category: 'Soins', alt: 'Salon de beauté Sophie Glamour' },
  { src: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?w=600&q=80&fit=crop', label: 'Maquillage soirée', category: 'Maquillage', alt: 'Maquillage soirée glamour' },
  { src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&q=80&fit=crop', label: 'Brushing', category: 'Coiffure', alt: 'Brushing lissage femme' },
  { src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80&fit=crop', label: 'Soin corps', category: 'Soins', alt: 'Soin corps relaxation' },
  { src: 'https://images.unsplash.com/photo-1500840216050-6ffa99d75160?w=600&q=80&fit=crop', label: 'Chignon soirée', category: 'Coiffure', alt: 'Chignon soirée mariage' },
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('Tout')

  const filtered = activeCategory === 'Tout'
    ? allImages
    : allImages.filter((img) => img.category === activeCategory)

  return (
    <>
      {/* Cinematic Hero */}
      <section className="relative flex items-end overflow-hidden" style={{ minHeight: '55vh' }}>
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=1600&q=85&fit=crop"
            alt="Galerie Sophie Glamour"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.55) 100%)' }} />
        </div>
        <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 pb-14 pt-40">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-10 bg-gold/60" />
            <span className="text-gold/80 text-[11px] tracking-[0.3em] uppercase font-light">Nos Réalisations</span>
          </div>
          <h1
            className="font-display font-light text-white leading-[1.05]"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}
          >
            La <em className="italic font-semibold text-gold">Galerie</em>
          </h1>
          <p className="text-white/55 mt-4 max-w-lg text-sm leading-relaxed">
            Chaque photo raconte une transformation. Découvrez le travail de nos experts.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-xs font-semibold tracking-widest uppercase transition-all duration-200
                  ${activeCategory === cat
                    ? 'bg-primary text-white'
                    : 'border border-gold/30 text-muted hover:border-primary hover:text-primary'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <GalleryGrid images={filtered} />

          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted">
              <p className="font-display text-2xl mb-2">Aucune photo dans cette catégorie.</p>
              <p className="text-sm">Les nouvelles réalisations arrivent bientôt.</p>
            </div>
          )}
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-16 bg-dark">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="text-gold text-xs tracking-ultra uppercase mb-3">Instagram</p>
          <h2 className="font-display text-3xl text-white font-light mb-3">
            Suivez-nous sur Instagram
          </h2>
          <p className="text-white/50 text-sm mb-6">
            Découvrez nos dernières créations sur @sophie_glamour_cm
          </p>
          <a
            href="https://www.instagram.com/sophie_glamour_cm/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 border border-gold/40 text-gold text-sm font-semibold tracking-wide uppercase hover:bg-gold hover:text-dark transition-all duration-200"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            @sophie_glamour_cm
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-surface">
        <div className="max-w-xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl text-dark-soft font-light mb-3">
            Envie d&apos;une transformation ?
          </h2>
          <p className="text-muted text-sm mb-6">
            Réservez votre séance et confiez-vous à nos experts.
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-semibold text-sm tracking-wide uppercase hover:bg-primary-dark transition-colors"
          >
            Prendre Rendez-vous →
          </Link>
        </div>
      </section>
    </>
  )
}
