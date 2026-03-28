import Link from 'next/link'
import HeroSection from '@/components/HeroSection'

const WHATSAPP = '237699027227'

// ── Image tile data for service categories ──────────────────────────────────
const serviceCategories = [
  {
    label: 'Coiffure',
    sub: 'Coupe · Tresses · Coloration · Brushing',
    href: '/services',
    img: 'https://images.unsplash.com/photo-1580618432251-4a1e5f53bd02?w=800&q=85&fit=crop',
  },
  {
    label: 'Onglerie',
    sub: 'Manucure · Gel · Acrylique · Nail Art',
    href: '/services',
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=85&fit=crop',
  },
  {
    label: 'Soins',
    sub: 'Visage · Épilation · Gommage Corps',
    href: '/services',
    img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=85&fit=crop',
  },
  {
    label: 'Relaxation',
    sub: 'Massage Corps · Dos & Nuque · Rituel',
    href: '/services',
    img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=85&fit=crop',
  },
]

// ── Testimonials ────────────────────────────────────────────────────────────
const testimonials = [
  {
    name: 'Christelle M.',
    service: 'Coiffure & Nail Art',
    text: 'Sophie Glamour, c\'est LE salon de référence à Douala. Le personnel est professionnel, chaleureux, et le résultat est toujours impeccable.',
    stars: 5,
  },
  {
    name: 'Rodrigue K.',
    service: 'Coupe Homme',
    text: 'En tant qu\'homme, j\'hésitais à venir, mais l\'espace mixte est vraiment accueillant. Coupe parfaite, ambiance au top.',
    stars: 5,
  },
  {
    name: 'Sandrine T.',
    service: 'Soin du visage & Massage',
    text: 'Un moment de pure détente. Mes soins du visage et le massage m\'ont totalement régénérée. Le cadre est raffiné, le service 5 étoiles.',
    stars: 5,
  },
]

// ── Gallery images ───────────────────────────────────────────────────────────
const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1580618432251-4a1e5f53bd02?w=600&q=80&fit=crop', label: 'Tresses' },
  { src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop', label: 'Nail Art' },
  { src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&fit=crop', label: 'Coiffure' },
  { src: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&q=80&fit=crop', label: 'Coloration' },
  { src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&fit=crop', label: 'Soins' },
  { src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80&fit=crop', label: 'Salon' },
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <HeroSection />

      {/* ── TICKER STRIP ─────────────────────────────────────────────────── */}
      <div className="bg-primary overflow-hidden py-3.5">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="text-white/90 text-[11px] tracking-[0.25em] uppercase font-light flex-shrink-0">
              Coiffure &nbsp;·&nbsp; Onglerie &nbsp;·&nbsp; Soins Esthétiques &nbsp;·&nbsp; Relaxation &nbsp;·&nbsp; Espace Mixte &nbsp;·&nbsp; Bonapriso, Douala
            </span>
          ))}
        </div>
      </div>

      {/* ── MANIFESTO ────────────────────────────────────────────────────── */}
      <section className="py-28 bg-background">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-display font-light text-dark-soft leading-[1.25]"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Nous ne faisons pas que vous coiffer.<br />
            <em className="font-semibold not-italic text-primary">Nous vous transformons.</em>
          </p>
          <div className="gold-divider mt-10 mb-10" />
          <p className="text-muted text-sm leading-relaxed max-w-xl mx-auto">
            Depuis plus de 10 ans, Sophie Glamour est le rendez-vous beauté incontournable de Bonapriso.
            Coiffure, onglerie, soins, relaxation — chaque prestation est une signature.
          </p>
        </div>
      </section>

      {/* ── SERVICE IMAGE TILES ──────────────────────────────────────────── */}
      <section className="bg-dark">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCategories.map((cat) => (
            <Link key={cat.label} href={cat.href} className="group relative overflow-hidden aspect-[3/4] lg:aspect-auto lg:h-[520px] block">
              {/* Image */}
              <img
                src={cat.img}
                alt={cat.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/90 transition-all duration-500" />
              {/* Gold top accent — appears on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-7 translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
                <h3 className="font-display text-3xl font-light text-white mb-1">{cat.label}</h3>
                <p className="text-white/50 text-xs tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2">
                  {cat.sub}
                </p>
                <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-gold text-[11px] tracking-widest uppercase font-semibold">Voir le menu</span>
                  <span className="text-gold text-xs">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── STATS STRIP ─────────────────────────────────────────────────── */}
      <section className="py-16 bg-dark border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: '10+', label: 'Années d\'expertise' },
              { number: '500+', label: 'Transformations' },
              { number: '4', label: 'Univers beauté' },
              { number: '100%', label: 'Satisfaction client' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl lg:text-5xl font-light text-gold mb-2">{s.number}</div>
                <div className="text-white/40 text-xs tracking-widest uppercase">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDITORIAL IMAGE + TEXT SPLIT ─────────────────────────────────── */}
      <section className="grid lg:grid-cols-2 min-h-[600px]">
        {/* Image */}
        <div className="relative overflow-hidden min-h-[400px] lg:min-h-0">
          <img
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=85&fit=crop"
            alt="Sophie Glamour transformation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/10" />
        </div>
        {/* Text */}
        <div className="flex flex-col justify-center px-10 lg:px-16 xl:px-24 py-20 bg-background">
          <span className="section-label mb-4">Notre promesse</span>
          <div className="gold-divider-left mb-8" />
          <h2 className="font-display font-light text-dark-soft leading-tight mb-6"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
            Chaque visite,<br />
            <em className="font-semibold not-italic">une expérience unique</em>
          </h2>
          <p className="text-muted text-sm leading-relaxed mb-4 max-w-md">
            De la coupe la plus simple au rituel beauté le plus complet, nos experts s&apos;adaptent à votre personnalité, vos envies, votre style.
          </p>
          <p className="text-muted text-sm leading-relaxed mb-10 max-w-md">
            Espace mixte par conviction — chez Sophie Glamour, la beauté n&apos;a pas de genre. Hommes et femmes y trouvent leur bonheur.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/about"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-dark-soft border-b border-dark/30 pb-0.5 hover:text-primary hover:border-primary transition-all w-fit">
              Notre histoire →
            </Link>
            <Link href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-dark-soft border-b border-dark/30 pb-0.5 hover:text-primary hover:border-primary transition-all w-fit">
              Nos services →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FORFAITS TEASER ──────────────────────────────────────────────── */}
      <section className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center mb-12">
            <div>
              <span className="section-label">Offres exclusives</span>
              <div className="gold-divider-left mt-3 mb-5" />
              <h2 className="font-display font-light text-dark-soft"
                style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)' }}>
                Forfaits &amp; <em className="font-semibold not-italic">Bons Cadeaux</em>
              </h2>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-md lg:ml-auto">
              Des packages pensés pour vous offrir l&apos;expérience beauté complète, à prix maîtrisé. Bons cadeaux disponibles — l&apos;idée cadeau idéale.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { icon: '✦', name: 'Forfait Beauté Complète', services: 'Coupe · Manucure · Soin visage', price: '22 000 FCFA', saving: 'Économisez 6 000 FCFA' },
              { icon: '◈', name: 'Forfait Détente Totale', services: 'Massage · Gommage · Soin visage', price: '35 000 FCFA', saving: 'Économisez 9 000 FCFA' },
              { icon: '🎁', name: 'Bon Cadeau', services: 'Valable sur tous les services · 3 mois', price: 'Dès 10 000 FCFA', saving: 'Livrable sur WhatsApp' },
            ].map((f) => (
              <Link key={f.name} href="/forfaits"
                className="group bg-white p-8 hover:bg-dark transition-all duration-400"
                style={{ borderTop: '2px solid #D4AF7A' }}>
                <div className="text-xl text-gold mb-4">{f.icon}</div>
                <h3 className="font-display text-lg font-semibold text-dark-soft group-hover:text-white transition-colors mb-2">{f.name}</h3>
                <p className="text-muted text-xs group-hover:text-white/50 transition-colors mb-5 leading-relaxed">{f.services}</p>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="font-display text-xl font-bold text-primary group-hover:text-gold transition-colors">{f.price}</div>
                    <div className="text-[10px] text-green-600 group-hover:text-green-400 transition-colors mt-0.5">{f.saving}</div>
                  </div>
                  <span className="text-gold text-sm opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/forfaits"
              className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-semibold text-dark-soft border-b border-dark/30 pb-0.5 hover:text-primary hover:border-primary transition-all">
              Voir tous les forfaits &amp; promotions →
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-dark">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label text-gold">Ils nous font confiance</span>
            <div className="gold-divider mt-3 mb-5" />
            <h2 className="font-display font-light text-white"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Ce qu&apos;ils <em className="font-semibold not-italic text-gold">disent</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="border border-white/10 p-8 relative hover:border-gold/30 transition-colors duration-300">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <span key={j} className="text-gold text-xs">★</span>
                  ))}
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-7 font-light italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <span className="text-primary font-semibold text-xs">{t.name[0]}</span>
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">{t.name}</div>
                    <div className="text-white/30 text-xs">{t.service}</div>
                  </div>
                </div>
                <span className="absolute top-5 right-6 font-display text-6xl text-white/5 leading-none select-none">&ldquo;</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY STRIP ────────────────────────────────────────────────── */}
      <section className="bg-background">
        {/* Header */}
        <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-20 pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="section-label">Nos réalisations</span>
            <div className="gold-divider-left mt-3 mb-4" />
            <h2 className="font-display font-light text-dark-soft"
              style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)' }}>
              La <em className="font-semibold not-italic">Galerie</em>
            </h2>
          </div>
          <Link href="/gallery"
            className="text-xs tracking-[0.2em] uppercase font-semibold text-dark-soft border-b border-dark/30 pb-0.5 hover:text-primary hover:border-primary transition-all self-start sm:self-auto">
            Voir toutes les photos →
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {galleryImages.map((img, i) => (
            <div key={i} className="group relative overflow-hidden aspect-square">
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <span className="text-white text-[10px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold">
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FULL-WIDTH CTA ────────────────────────────────────────────────── */}
      <section className="relative py-32 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=80&fit=crop"
          alt="Sophie Glamour salon"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative text-center max-w-2xl mx-auto px-6">
          <span className="section-label text-gold block mb-4">Prêt(e) ?</span>
          <h2 className="font-display font-light text-white mb-6"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}>
            Votre transformation<br />
            <em className="font-semibold not-italic text-gold">commence ici</em>
          </h2>
          <p className="text-white/50 text-sm mb-10 max-w-sm mx-auto">
            Réservez en quelques secondes. Notre équipe vous accueille du mardi au dimanche, de 7h30 à 21h00.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking"
              className="inline-flex items-center justify-center px-10 py-4 bg-white text-dark font-semibold text-xs tracking-[0.2em] uppercase hover:bg-gold transition-all duration-300">
              Prendre Rendez-vous
            </Link>
            <a href={`https://wa.me/${WHATSAPP}?text=Bonjour%20Sophie%20Glamour%2C%20je%20souhaite%20prendre%20rendez-vous`}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-10 py-4 border border-white/30 text-white font-light text-xs tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-all duration-300">
              WhatsApp Direct
            </a>
          </div>
        </div>
      </section>

      {/* ── FIND US ──────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="section-label">Venir nous voir</span>
              <div className="gold-divider-left mt-3 mb-8" />
              <h2 className="font-display font-light text-dark-soft mb-8"
                style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
                Nous sommes à <em className="font-semibold not-italic">Bonapriso</em>
              </h2>
              <ul className="space-y-5 mb-8">
                {[
                  { icon: '📍', label: 'Adresse', value: 'Bonapriso, Douala, Cameroun' },
                  { icon: '🕐', label: 'Horaires', value: 'Mardi – Dimanche · 7h30 – 21h00\nLundi fermé' },
                  { icon: '📞', label: 'Téléphone', value: '+237 699 02 72 27\n+237 690 22 78 78' },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-4">
                    <span className="text-lg mt-0.5">{item.icon}</span>
                    <div>
                      <div className="text-[10px] tracking-widest uppercase text-muted mb-1">{item.label}</div>
                      <div className="text-dark-soft text-sm whitespace-pre-line">{item.value}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <a href={`https://wa.me/${WHATSAPP}?text=Bonjour%20Sophie%20Glamour%2C%20je%20souhaite%20prendre%20rendez-vous`}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-3.5 bg-primary text-white text-xs font-semibold tracking-[0.2em] uppercase hover:bg-primary-dark transition-colors">
                Nous écrire sur WhatsApp
              </a>
            </div>
            <div className="h-72 lg:h-[420px] overflow-hidden border border-gold/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.8!2d9.6922!3d4.0397!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1061128d8db34c8b%3A0xd8c79d1b8c5e6a3!2sBonapriso%2C%20Douala%2C%20Cameroon!5e0!3m2!1sfr!2scm!4v1711000000000!5m2!1sfr!2scm"
                width="100%" height="100%"
                style={{ border: 0 }}
                allowFullScreen="" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sophie Glamour — Bonapriso, Douala"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
