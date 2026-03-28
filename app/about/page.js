'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const values = [
  {
    icon: '✦',
    title: 'Détail',
    description: 'Chaque service est réalisé avec une attention minutieuse aux détails. Rien n\'est laissé au hasard.',
  },
  {
    icon: '◈',
    title: 'Précision',
    description: 'Nos techniciens maîtrisent leur art avec des années d\'expérience et une formation continue.',
  },
  {
    icon: '◇',
    title: 'Qualité',
    description: 'Nous utilisons exclusivement des produits professionnels haut de gamme pour des résultats durables.',
  },
  {
    icon: '○',
    title: 'Accueil',
    description: 'Un environnement chaleureux, inclusif et sans jugement pour que chaque client se sente chez lui.',
  },
]

const team = [
  {
    name: 'Sophie',
    role: 'Fondatrice & Directrice',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80&fit=crop&crop=faces',
    bio: 'Passionnée de beauté depuis toujours, Sophie a fondé l\'institut avec une vision claire : offrir à Douala un espace de beauté haut de gamme, accessible et mixte.',
  },
  {
    name: 'Marianne',
    role: 'Coiffeuse Senior',
    image: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?w=400&q=80&fit=crop&crop=faces',
    bio: 'Spécialiste des techniques de coloration et des coiffures de cérémonie. Marianne transforme chaque rendez-vous en moment d\'exception.',
  },
  {
    name: 'Joëlle',
    role: 'Technicienne Onglerie',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80&fit=crop&crop=faces',
    bio: 'Artiste des ongles depuis 7 ans, Joëlle crée des nail arts uniques et des poses impeccables qui font la signature de l\'atelier.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Cinematic Hero */}
      <section className="relative flex items-end overflow-hidden" style={{ minHeight: '60vh' }}>
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1600&q=85&fit=crop"
            alt="Sophie Glamour équipe"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.55) 100%)' }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 pb-16 pt-40"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-10 bg-gold/60" />
            <span className="text-gold/80 text-[11px] tracking-[0.3em] uppercase font-light">Notre Histoire</span>
          </div>
          <h1
            className="font-display font-light text-white leading-[1.05]"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}
          >
            Plus de <em className="italic font-semibold text-gold">10 ans</em> de passion
          </h1>
          <p className="text-white/55 mt-4 max-w-lg text-sm leading-relaxed">
            Une histoire de beauté, de confiance et d&apos;excellence construite jour après jour à Douala.
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=700&q=85&fit=crop"
                alt="Institut Sophie Glamour coiffure"
                className="w-full h-[500px] object-cover"
              />
              {/* 10 years badge */}
              <div className="absolute -bottom-8 -right-8 w-28 h-28 flex flex-col items-center justify-center rounded-full border-2 border-gold bg-dark shadow-2xl">
                <div className="absolute inset-2 rounded-full border border-gold/30" />
                <span className="font-display text-4xl font-bold text-gold leading-none">10</span>
                <span className="text-gold/70 text-[9px] tracking-ultra uppercase">ans</span>
              </div>
            </div>

            <div>
              <span className="section-label">Notre Histoire</span>
              <div className="gold-divider-left mt-3 mb-6" />
              <h2 className="font-display text-4xl text-dark-soft font-light mb-6">
                Née d&apos;une passion,<br />
                <em className="font-semibold not-italic">grandie par la confiance</em>
              </h2>
              <div className="space-y-4 text-muted text-sm leading-relaxed">
                <p>
                  Il y a plus de dix ans, Sophie ouvrait les portes de son premier salon à Douala avec une conviction simple mais profonde : chaque personne mérite de se sentir belle, soignée et valorisée.
                </p>
                <p>
                  Dès les premiers mois, la réputation de Sophie Glamour s&apos;est bâtie sur la qualité irréprochable des prestations et la chaleur de l&apos;accueil. Coiffure, onglerie, soins esthétiques — chaque service est devenu une référence dans la ville.
                </p>
                <p>
                  Aujourd&apos;hui, Sophie Glamour est bien plus qu&apos;un salon : c&apos;est un espace mixte haut de gamme où hommes et femmes viennent se ressourcer, se transformer et repartir avec le sourire.
                </p>
              </div>

              {/* Founder quote */}
              <blockquote className="mt-8 border-l-2 border-gold pl-5 italic font-display text-lg text-dark-soft font-light">
                &ldquo;La beauté est dans les détails. Mon rôle est de vous aider à les révéler.&rdquo;
                <footer className="mt-2 text-sm text-muted not-italic font-body">— Sophie, Fondatrice</footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-label">Ce qui nous définit</span>
            <div className="gold-divider mt-3 mb-5" />
            <h2 className="font-display text-4xl lg:text-5xl text-dark-soft font-light">
              Nos <em className="font-semibold not-italic">Valeurs</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white p-8 text-center group hover:shadow-lg transition-shadow duration-300" style={{ borderTop: '2px solid #D4AF7A' }}>
                <div className="text-2xl text-gold mb-4">{v.icon}</div>
                <h3 className="font-display text-xl font-semibold text-dark-soft mb-3 tracking-wide">{v.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-label">Les Experts</span>
            <div className="gold-divider mt-3 mb-5" />
            <h2 className="font-display text-4xl lg:text-5xl text-dark-soft font-light">
              Notre <em className="font-semibold not-italic">Équipe</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group">
                <div className="img-zoom overflow-hidden mb-5 aspect-[3/4]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-1">
                  <h3 className="font-display text-xl font-semibold text-dark-soft">{member.name}</h3>
                  <p className="text-gold text-xs tracking-wide uppercase mt-0.5 mb-3">{member.role}</p>
                  <p className="text-muted text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-dark">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl text-white font-light mb-4">
            Prêt(e) à vivre l&apos;expérience{' '}
            <em className="font-semibold not-italic text-gold">Sophie Glamour</em> ?
          </h2>
          <p className="text-white/60 text-sm mb-8">
            Rejoignez les milliers de clients qui nous font confiance depuis 10 ans.
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-semibold text-sm tracking-widest uppercase hover:bg-primary-dark transition-colors"
          >
            Prendre Rendez-vous →
          </Link>
        </div>
      </section>
    </>
  )
}
