import Link from 'next/link'

export const metadata = {
  title: 'Page introuvable — Sophie Glamour',
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
      {/* Decorative */}
      <div className="mb-8">
        <div className="w-20 h-20 mx-auto rounded-full border-2 border-gold flex items-center justify-center mb-6">
          <span className="font-display text-3xl font-bold text-gold">404</span>
        </div>
        <div className="gold-divider mb-6" />
      </div>

      <span className="section-label mb-3">Page introuvable</span>
      <h1 className="font-display text-4xl lg:text-5xl text-dark-soft font-light mb-4">
        Cette page n&apos;existe <em className="font-semibold not-italic">pas</em>
      </h1>
      <p className="text-muted text-sm max-w-md mb-10 leading-relaxed">
        La page que vous recherchez a peut-être été déplacée ou n&apos;existe pas. Revenez à l&apos;accueil pour continuer votre visite.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white font-semibold text-sm tracking-widest uppercase hover:bg-primary-dark transition-colors"
        >
          ← Retour à l&apos;accueil
        </Link>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold/40 text-gold-dark font-semibold text-sm tracking-wide uppercase hover:bg-gold/10 transition-colors"
        >
          Nos services
        </Link>
      </div>

      {/* Quick links */}
      <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 justify-center">
        {[
          { label: 'Galerie', href: '/gallery' },
          { label: 'Forfaits', href: '/forfaits' },
          { label: 'Réservation', href: '/booking' },
          { label: 'Contact', href: '/contact' },
        ].map((l) => (
          <Link key={l.href} href={l.href} className="text-xs text-muted hover:text-primary transition-colors tracking-wide uppercase">
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
