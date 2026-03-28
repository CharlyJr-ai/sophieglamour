import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: {
    default: 'Sophie Glamour | Institut de Beauté à Douala',
    template: '%s — Sophie Glamour',
  },
  description: 'Sophie Glamour, votre institut de beauté haut de gamme à Douala depuis plus de 10 ans. Coiffure homme et femme, onglerie, soins esthétiques et relaxation. Espace mixte.',
  keywords: ['institut beauté Douala', 'coiffure Douala', 'onglerie Douala', 'soins esthétiques Cameroun', 'sophie glamour', 'salon beauté Cameroun'],
  authors: [{ name: 'Sophie Glamour' }],
  creator: 'Sophie Glamour',
  metadataBase: new URL('https://sophie-glamour.com'),
  openGraph: {
    title: 'Sophie Glamour — Institut de Beauté à Douala',
    description: 'Détail, précision à votre service depuis 10 ans. Coiffure, Onglerie, Soins, Relaxation.',
    url: 'https://sophie-glamour.com',
    siteName: 'Sophie Glamour',
    locale: 'fr_CM',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sophie Glamour — Institut de Beauté à Douala',
    description: 'Détail, précision à votre service depuis 10 ans.',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BeautySalon',
              name: 'Sophie Glamour',
              description: 'Institut de beauté haut de gamme à Douala — Coiffure, Onglerie, Soins, Relaxation',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Bonapriso',
                addressLocality: 'Douala',
                addressCountry: 'CM',
              },
              openingHours: 'Tu-Su 07:30-21:00',
              telephone: '+237699027227',
              url: 'https://sophie-glamour.com',
              sameAs: [
                'https://www.instagram.com/sophie_glamour_cm/',
                'https://www.facebook.com/SophieGlamour12/',
              ],
            }),
          }}
        />
      </head>
      <body className="bg-background font-body">
        <Navbar />
        <main>{children}</main>
        <Footer />
        {/* WhatsApp Float Button */}
        <a
          href="https://wa.me/237699027227?text=Bonjour%20Sophie%20Glamour%2C%20je%20souhaite%20prendre%20rendez-vous"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contacter sur WhatsApp"
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-transform hover:scale-110"
          style={{ backgroundColor: '#25D366' }}
        >
          <svg viewBox="0 0 24 24" fill="white" width="28" height="28">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </body>
    </html>
  )
}
