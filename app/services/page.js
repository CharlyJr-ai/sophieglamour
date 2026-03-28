'use client'

import { useState } from 'react'
import Link from 'next/link'
import ServiceCard from '@/components/ServiceCard'
import { motion, AnimatePresence } from 'framer-motion'

const tabs = ['Coiffure', 'Onglerie', 'Soins', 'Relaxation']

const services = {
  Coiffure: [
    {
      image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600&q=80&fit=crop',
      title: 'Coupe Femme',
      description: 'Coupe sur tous types de cheveux — naturels, défrisés, texturés. Avec conseil personnalisé.',
      duration: '45 – 90 min',
      price: '3 500 – 8 000 FCFA',
      gender: 'femmes',
    },
    {
      image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80&fit=crop',
      title: 'Coupe Homme',
      description: 'Coupe moderne ou classique, avec entretien de la barbe inclus selon la formule.',
      duration: '30 – 45 min',
      price: '2 500 – 4 000 FCFA',
      gender: 'hommes',
    },
    {
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80&fit=crop',
      title: 'Coloration',
      description: 'Coloration complète, balayage, mèches. Techniques variées pour femme et homme.',
      duration: '90 – 150 min',
      price: '15 000 – 35 000 FCFA',
      gender: 'mixte',
    },
    {
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&fit=crop',
      title: 'Tresses Africaines',
      description: 'Box braids, cornrows, vanilles, goddess braids. Un savoir-faire africain authentique.',
      duration: '2h – 5h',
      price: '8 000 – 25 000 FCFA',
      gender: 'femmes',
    },
    {
      image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80&fit=crop',
      title: 'Brushing & Lissage',
      description: 'Brushing volume, lissage kératine, défrisage. Pour une chevelure lisse et brillante.',
      duration: '45 – 90 min',
      price: '5 000 – 12 000 FCFA',
      gender: 'femmes',
    },
    {
      image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80&fit=crop',
      title: 'Coiffure Mariée / Soirée',
      description: 'Chignons élaborés, ondulations, accessoires. La coiffure de vos plus beaux moments.',
      duration: '90 – 180 min',
      price: 'À partir de 25 000 FCFA',
      gender: 'femmes',
    },
  ],
  Onglerie: [
    {
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop',
      title: 'Manucure Classique',
      description: 'Soin des mains complet : limage, soin cuticules, massage, pose vernis classique.',
      duration: '45 min',
      price: '3 000 – 6 000 FCFA',
      gender: 'femmes',
    },
    {
      image: 'https://images.unsplash.com/photo-1632345031435-8727f592d8db?w=600&q=80&fit=crop',
      title: 'Pédicure Complète',
      description: 'Bain de pieds, soin des ongles, gommage, massage, pose vernis. Pieds régénérés.',
      duration: '60 min',
      price: '4 000 – 8 000 FCFA',
      gender: 'mixte',
    },
    {
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop&crop=bottom',
      title: 'Pose Ongles Gel',
      description: 'Pose de capsules ou extension gel. Résultat naturel et résistant jusqu\'à 3 semaines.',
      duration: '90 min',
      price: '12 000 – 18 000 FCFA',
      gender: 'femmes',
    },
    {
      image: 'https://images.unsplash.com/photo-1599206551707-51a7c09bade7?w=600&q=80&fit=crop',
      title: 'Pose Ongles Acrylique',
      description: 'Sculpture acrylique pour une longueur et une solidité maximales. Finis impeccables.',
      duration: '90 – 120 min',
      price: '14 000 – 22 000 FCFA',
      gender: 'femmes',
    },
    {
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop&crop=top',
      title: 'Nail Art',
      description: 'Designs sur mesure : dégradés, motifs floraux, strass, french twist. Art sur mesure.',
      duration: '+30 – 60 min',
      price: '4 000 – 10 000 FCFA',
      gender: 'femmes',
    },
  ],
  Soins: [
    {
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&fit=crop',
      title: 'Soin du Visage',
      description: 'Nettoyage en profondeur, exfoliation, masque, sérum, hydratation. Peau lumineuse.',
      duration: '60 – 75 min',
      price: '10 000 – 18 000 FCFA',
      gender: 'mixte',
    },
    {
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&q=80&fit=crop',
      title: 'Épilation Sourcils',
      description: 'Mise en forme et épilation des sourcils à la pince ou à la cire. Regard redessiné.',
      duration: '15 – 20 min',
      price: '1 500 – 2 500 FCFA',
      gender: 'femmes',
    },
    {
      image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600&q=80&fit=crop',
      title: 'Épilation Corps',
      description: 'Épilation à la cire des jambes, aisselles, maillot et autres zones. Peau douce et lisse.',
      duration: '30 – 60 min',
      price: '5 000 – 12 000 FCFA',
      gender: 'femmes',
    },
    {
      image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80&fit=crop',
      title: 'Gommage Corps',
      description: 'Exfoliation du corps entier pour éliminer les cellules mortes et illuminer la peau.',
      duration: '45 – 60 min',
      price: '8 000 – 15 000 FCFA',
      gender: 'mixte',
    },
  ],
  Relaxation: [
    {
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80&fit=crop',
      title: 'Massage Relaxant',
      description: 'Massage suédois corps entier aux huiles essentielles pour décontracter et régénérer.',
      duration: '60 min',
      price: '12 000 – 20 000 FCFA',
      gender: 'mixte',
    },
    {
      image: 'https://images.unsplash.com/photo-1600334130003-7775396a5d2a?w=600&q=80&fit=crop',
      title: 'Massage Dos & Nuque',
      description: 'Ciblage des zones de tension — dos, épaules, nuque. Idéal après une longue journée.',
      duration: '30 min',
      price: '7 000 – 10 000 FCFA',
      gender: 'mixte',
    },
    {
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80&fit=crop',
      title: 'Rituel Complet',
      description: 'Gommage + massage corps entier + masque visage. Un moment de pure indulgence.',
      duration: '90 min',
      price: '25 000 – 40 000 FCFA',
      gender: 'mixte',
    },
  ],
}

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState('Coiffure')

  return (
    <>
      {/* Cinematic Hero */}
      <section className="relative flex items-end overflow-hidden" style={{ minHeight: '60vh' }}>
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1580618432251-4a1e5f53bd02?w=1600&q=85&fit=crop"
            alt="Services Sophie Glamour"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.55) 100%)' }} />
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 pb-16 pt-40">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-10 bg-gold/60" />
            <span className="text-gold/80 text-[11px] tracking-[0.3em] uppercase font-light">
              Ce que nous proposons
            </span>
          </div>
          <h1
            className="font-display font-light text-white leading-[1.05]"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}
          >
            Nos <em className="italic font-semibold text-gold">Services</em>
          </h1>
          <p className="text-white/55 mt-4 max-w-lg text-sm leading-relaxed">
            Coiffure, Onglerie, Soins Esthétiques, Relaxation — chaque prestation est réalisée avec précision par nos experts.
          </p>
        </div>
      </section>

      {/* Tabs + Services */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Tab navigation */}
          <div className="flex flex-wrap gap-1 mb-12 border-b border-gold/20">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3.5 text-sm font-semibold tracking-wide uppercase transition-all duration-200 relative
                  ${activeTab === tab
                    ? 'text-primary'
                    : 'text-muted hover:text-dark-soft'
                  }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {services[activeTab].map((service) => (
                <ServiceCard key={service.title} {...service} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Note */}
      <div className="bg-surface py-5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-muted text-xs">
            Les tarifs indiqués sont des prix de départ indicatifs. Le prix final est confirmé lors de votre consultation.
            Contactez-nous sur WhatsApp pour un devis personnalisé.
          </p>
        </div>
      </div>

      {/* CTA */}
      <section className="py-20 bg-dark">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-10 bg-gold/50" />
            <span className="text-gold/70 text-[11px] tracking-[0.3em] uppercase">Prêt(e) ?</span>
            <div className="h-px w-10 bg-gold/50" />
          </div>
          <h2 className="font-display text-4xl text-white font-light mb-4">
            Vous avez trouvé votre <em className="italic font-semibold text-gold">service</em> ?
          </h2>
          <p className="text-white/50 text-sm mb-10">
            Réservez dès maintenant ou contactez-nous directement sur WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-dark font-semibold text-xs tracking-[0.2em] uppercase hover:bg-gold transition-colors duration-300"
            >
              Prendre Rendez-vous
            </Link>
            <a
              href="https://wa.me/237699027227?text=Bonjour%20Sophie%20Glamour%2C%20je%20souhaite%20des%20informations%20sur%20vos%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/30 text-white font-light text-xs tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-all duration-300"
            >
              Demander un devis
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
