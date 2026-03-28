import Link from 'next/link'

export const metadata = {
  title: 'Forfaits & Promotions — Sophie Glamour Douala',
  description: 'Découvrez les forfaits beauté et promotions de Sophie Glamour à Douala. Packages coiffure, onglerie, soins et bons cadeaux. Institut haut de gamme.',
}

const WHATSAPP = '237699027227'

const forfaits = [
  {
    name: 'Forfait Beauté Complète',
    badge: 'Le plus populaire',
    badgeColor: 'bg-primary text-white',
    services: [
      'Coupe + brushing femme',
      'Manucure classique',
      'Soin du visage basique',
      'Épilation sourcils',
    ],
    price: '22 000 FCFA',
    priceNote: 'au lieu de 28 000 FCFA',
    savings: 'Économisez 6 000 FCFA',
    icon: '✦',
    isGift: false,
  },
  {
    name: 'Forfait Détente Totale',
    badge: 'Nouveau',
    badgeColor: 'bg-gold text-dark',
    services: [
      'Massage relaxant 60 min',
      'Gommage corps',
      'Soin du visage complet',
      'Manucure ou pédicure',
    ],
    price: '35 000 FCFA',
    priceNote: 'au lieu de 44 000 FCFA',
    savings: 'Économisez 9 000 FCFA',
    icon: '◈',
    isGift: false,
  },
  {
    name: 'Forfait Mariée',
    badge: 'Sur mesure',
    badgeColor: 'bg-dark text-gold',
    services: [
      'Coiffure de cérémonie',
      'Maquillage complet',
      'Pose ongles gel (mains + pieds)',
      'Soin du visage le matin',
    ],
    price: 'À partir de 65 000 FCFA',
    priceNote: 'Devis personnalisé',
    savings: null,
    icon: '◇',
    isGift: false,
  },
  {
    name: 'Forfait Homme Premium',
    badge: 'Espace mixte',
    badgeColor: 'bg-slate-700 text-white',
    services: [
      'Coupe + coiffage homme',
      'Soin du visage homme',
      'Massage dos & nuque 30 min',
      'Pédicure classique',
    ],
    price: '28 000 FCFA',
    priceNote: 'au lieu de 35 000 FCFA',
    savings: 'Économisez 7 000 FCFA',
    icon: '○',
    isGift: false,
  },
  {
    name: 'Bon Cadeau Beauté',
    badge: 'Idée cadeau',
    badgeColor: 'bg-gold text-dark',
    services: [
      'Valeur au choix : 10 000 / 20 000 / 30 000 FCFA',
      'Valable 3 mois',
      'Pour tous les services',
      'Livrable sur WhatsApp',
    ],
    price: 'Dès 10 000 FCFA',
    priceNote: 'Toutes valeurs disponibles',
    savings: null,
    icon: '🎁',
    isGift: true,
  },
  {
    name: 'Forfait Onglerie Glamour',
    badge: 'Tendance',
    badgeColor: 'bg-primary/80 text-white',
    services: [
      'Pose ongles gel ou acrylique',
      'Nail art sur 2 doigts offert',
      'Pédicure classique',
      'Soin mains cuticules',
    ],
    price: '20 000 FCFA',
    priceNote: 'au lieu de 26 000 FCFA',
    savings: 'Économisez 6 000 FCFA',
    icon: '💎',
    isGift: false,
  },
]

const promos = [
  {
    title: 'Happy Monday',
    description: '20% de réduction sur tous les soins du visage le lundi.',
    code: null,
    color: 'border-primary/30 bg-primary/5',
  },
  {
    title: 'Fidélité',
    description: 'Votre 5e visite vous offre une réduction de 15% sur votre prochaine prestation.',
    code: null,
    color: 'border-gold/40 bg-gold/5',
  },
  {
    title: 'Parrainage',
    description: 'Parrainez une amie et recevez chacune 2 000 FCFA de remise sur votre prochaine visite.',
    code: null,
    color: 'border-dark/20 bg-dark/5',
  },
]

export default function ForfaitsPage() {
  return (
    <>
      {/* Cinematic Hero */}
      <section className="relative flex items-end overflow-hidden" style={{ minHeight: '55vh' }}>
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=85&fit=crop"
            alt="Sophie Glamour forfaits"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.55) 100%)' }} />
        </div>
        <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 pb-14 pt-40">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-10 bg-gold/60" />
            <span className="text-gold/80 text-[11px] tracking-[0.3em] uppercase font-light">Offres Exclusives</span>
          </div>
          <h1
            className="font-display font-light text-white leading-[1.05]"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}
          >
            Forfaits &amp; <em className="italic font-semibold text-gold">Promotions</em>
          </h1>
          <p className="text-white/55 mt-4 max-w-lg text-sm leading-relaxed">
            Des packages conçus pour sublimer votre beauté complète à prix maîtrisé. Bons cadeaux disponibles.
          </p>
        </div>
      </section>

      {/* Forfaits Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-label">Nos packages</span>
            <div className="gold-divider mt-3 mb-5" />
            <h2 className="font-display text-4xl text-dark-soft font-light">
              Choisissez votre <em className="font-semibold not-italic">Forfait</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forfaits.map((f) => {
              const waMsg = encodeURIComponent(`Bonjour Sophie Glamour, je suis intéressé(e) par le forfait : ${f.name} — ${f.price}`)
              return (
                <div
                  key={f.name}
                  className={`relative flex flex-col bg-white shadow-sm hover:shadow-md transition-shadow duration-300 ${f.isGift ? 'border-2 border-gold' : ''}`}
                  style={!f.isGift ? { borderTop: '2px solid #D4AF7A' } : {}}
                >
                  {/* Badge */}
                  <div className="px-6 pt-5 pb-0 flex items-start justify-between">
                    <span className={`text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 ${f.badgeColor}`}>
                      {f.badge}
                    </span>
                    <span className="text-2xl">{f.icon}</span>
                  </div>

                  <div className="px-6 pt-4 pb-6 flex flex-col flex-1">
                    <h3 className="font-display text-xl font-semibold text-dark-soft mb-4">{f.name}</h3>

                    {/* Services included */}
                    <ul className="space-y-2 mb-6 flex-1">
                      {f.services.map((s) => (
                        <li key={s} className="flex items-start gap-2.5 text-sm text-muted">
                          <span className="text-gold mt-0.5 flex-shrink-0">✓</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Price */}
                    <div className="pt-4 border-t border-surface">
                      <div className="flex items-baseline justify-between mb-1">
                        <span className="font-display text-xl font-bold text-primary">{f.price}</span>
                        {f.savings && (
                          <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 uppercase tracking-wide">
                            {f.savings}
                          </span>
                        )}
                      </div>
                      {f.priceNote && (
                        <p className="text-muted text-xs mb-4">{f.priceNote}</p>
                      )}
                      <a
                        href={`https://wa.me/${WHATSAPP}?text=${waMsg}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center justify-center gap-2 w-full py-3 font-semibold text-xs tracking-widest uppercase transition-all duration-200
                          ${f.isGift
                            ? 'bg-gold text-dark hover:bg-gold-dark'
                            : 'bg-primary text-white hover:bg-primary-dark'
                          }`}
                      >
                        {f.isGift ? '🎁 Offrir ce bon cadeau' : 'Réserver ce forfait'}
                      </a>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Promotions permanentes */}
      <section className="py-20 bg-surface">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-label">Toujours valables</span>
            <div className="gold-divider mt-3 mb-5" />
            <h2 className="font-display text-4xl text-dark-soft font-light">
              Nos <em className="font-semibold not-italic">Avantages Fidélité</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {promos.map((p) => (
              <div key={p.title} className={`p-7 border ${p.color}`}>
                <h3 className="font-display text-lg font-semibold text-dark-soft mb-3">{p.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bon cadeau highlight */}
      <section className="py-20 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'repeating-linear-gradient(45deg, #D4AF7A 0, #D4AF7A 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <div className="text-5xl mb-5">🎁</div>
          <span className="section-label text-gold">Offrir un moment de beauté</span>
          <div className="gold-divider mt-3 mb-5" />
          <h2 className="font-display text-4xl text-white font-light mb-4">
            Offrez un <em className="font-semibold not-italic text-gold">Bon Cadeau</em>
          </h2>
          <p className="text-white/60 text-sm mb-8 max-w-md mx-auto leading-relaxed">
            Anniversaire, fête des mères, Saint-Valentin — offrez un moment de beauté inoubliable. Nos bons cadeaux sont envoyés directement sur WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${WHATSAPP}?text=Bonjour%20Sophie%20Glamour%2C%20je%20souhaite%20commander%20un%20bon%20cadeau`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold text-dark font-semibold text-sm tracking-widest uppercase hover:bg-gold-dark transition-colors"
            >
              Commander un bon cadeau
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white font-semibold text-sm tracking-wide uppercase hover:bg-white/10 transition-colors"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-white">
        <div className="max-w-xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl text-dark-soft font-light mb-3">
            Vous avez des questions sur nos forfaits ?
          </h2>
          <p className="text-muted text-sm mb-6">
            Contactez-nous sur WhatsApp — nous vous conseillons selon vos besoins.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary text-white font-semibold text-sm tracking-wide uppercase hover:bg-primary-dark transition-colors"
            >
              Réserver un forfait
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-dark/20 text-dark-soft font-semibold text-sm tracking-wide uppercase hover:bg-dark hover:text-white transition-all duration-200"
            >
              Voir tous les services
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
