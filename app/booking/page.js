import BookingForm from '@/components/BookingForm'

export const metadata = {
  title: 'Réservation — Sophie Glamour Institut de Beauté Douala',
  description: 'Réservez votre rendez-vous en ligne chez Sophie Glamour. Coiffure, onglerie, soins et relaxation à Douala, Cameroun.',
}

const WHATSAPP = '237699027227'

export default function BookingPage() {
  return (
    <>
      {/* Cinematic Hero */}
      <section className="relative flex items-end overflow-hidden" style={{ minHeight: '50vh' }}>
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=1600&q=85&fit=crop"
            alt="Réservation Sophie Glamour"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.55) 100%)' }} />
        </div>
        <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 pb-14 pt-36">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-10 bg-gold/60" />
            <span className="text-gold/80 text-[11px] tracking-[0.3em] uppercase font-light">Votre Moment Beauté</span>
          </div>
          <h1
            className="font-display font-light text-white leading-[1.05]"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}
          >
            Prendre <em className="italic font-semibold text-gold">Rendez-vous</em>
          </h1>
          <p className="text-white/55 mt-4 max-w-md text-sm leading-relaxed">
            Remplissez le formulaire — un message WhatsApp pré-rempli s&apos;ouvrira pour confirmer votre réservation.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">

            {/* Form — 3 cols */}
            <div className="lg:col-span-3 bg-white p-8 lg:p-10 shadow-sm" style={{ borderTop: '2px solid #D4AF7A' }}>
              <h2 className="font-display text-2xl text-dark-soft mb-1">Votre réservation</h2>
              <p className="text-muted text-xs mb-8">Tous les champs marqués * sont obligatoires.</p>
              <BookingForm />
            </div>

            {/* Sidebar — 2 cols */}
            <div className="lg:col-span-2 space-y-8">
              {/* Info Card */}
              <div className="bg-dark text-white p-7">
                <h3 className="font-display text-xl mb-5 text-gold">Informations pratiques</h3>
                <ul className="space-y-4 text-sm text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="text-gold mt-0.5">📍</span>
                    <span>Bonapriso, Douala, Cameroun</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gold mt-0.5">🕐</span>
                    <div>
                      <p>Mar – Dim : 7h30 – 21h00</p>
                      <p>Lundi : Fermé</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gold mt-0.5">📞</span>
                    <span>+237 699 02 72 27</span>
                  </li>
                </ul>
                <div className="mt-6 pt-6 border-t border-white/10">
                  <a
                    href={`https://wa.me/${WHATSAPP}?text=Bonjour%20Sophie%20Glamour%2C%20je%20souhaite%20prendre%20rendez-vous`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold text-white hover:text-gold transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" className="text-green-400">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Réserver directement sur WhatsApp
                  </a>
                </div>
              </div>

              {/* How it works */}
              <div>
                <h3 className="font-display text-xl text-dark-soft mb-5">Comment ça marche ?</h3>
                <ol className="space-y-4">
                  {[
                    { n: '01', text: 'Remplissez le formulaire avec vos infos et le service souhaité.' },
                    { n: '02', text: 'Cliquez sur « Confirmer via WhatsApp ».' },
                    { n: '03', text: 'Un message pré-rempli s\'ouvre — envoyez-le simplement.' },
                    { n: '04', text: 'Notre équipe confirme votre rendez-vous rapidement.' },
                  ].map((step) => (
                    <li key={step.n} className="flex items-start gap-4">
                      <span className="font-display text-2xl font-bold text-gold/40 leading-none mt-0.5">{step.n}</span>
                      <p className="text-muted text-sm leading-relaxed">{step.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
