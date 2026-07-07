import { Playfair_Display, Inter, Lora } from 'next/font/google';
import CookieBanner from '@/components/CookieBanner/CookieBanner';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-italic',
  display: 'swap',
  weight: ['400', '500'],
  style: ['normal', 'italic'],
});

export const metadata = {
  title: {
    default: 'Locanda La Costanza — Trattoria Piemontese a Torino',
    template: '%s | Locanda La Costanza',
  },
  description:
    'Trattoria piemontese a Torino, Via Arvier 14. Tajarin fatti a mano, agnolotti del plin, brasato al Barolo, ottima carta dei vini. Tavoli all\'aperto, cani ammessi. 20–40€ a persona.',
  keywords: [
    'trattoria piemontese Torino',
    'cucina piemontese',
    'ristorante Torino',
    'agnolotti del plin',
    'brasato al Barolo',
    'tajarin',
    'Via Arvier Torino',
    'Locanda La Costanza',
    'trattoria Torino centro',
  ],
  metadataBase: new URL('https://www.locandalacostanza.it'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Locanda La Costanza — Trattoria Piemontese a Torino',
    description: 'Cucina piemontese autentica a Torino · Via Arvier 14 · 20–40€ · Tajarin, Agnolotti, Brasato al Barolo',
    type: 'website',
    locale: 'it_IT',
    url: 'https://www.locandalacostanza.it',
    siteName: 'Locanda La Costanza',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85',
        width: 1200,
        height: 630,
        alt: 'Locanda La Costanza — Trattoria Piemontese Torino',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Locanda La Costanza — Trattoria Piemontese Torino',
    description: 'Cucina piemontese autentica · Via Arvier 14, Torino',
  },
  robots: { index: true, follow: true },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Locanda La Costanza',
  description:
    'Trattoria piemontese autentica a Torino. Tajarin fatti a mano, agnolotti del plin, brasato al Barolo, ottima carta dei vini.',
  url: 'https://www.locandalacostanza.it',
  telephone: '+39 375 840 7900',
  email: 'Locandalacostanza@gmail.com',
  image: ['https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Via Arvier, 14',
    addressLocality: 'Torino',
    postalCode: '10141',
    addressRegion: 'TO',
    addressCountry: 'IT',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 45.0946, longitude: 7.6282 },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Wednesday', 'Thursday'], opens: '12:00', closes: '14:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Wednesday', 'Thursday'], opens: '19:00', closes: '22:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Friday', 'Saturday'], opens: '12:00', closes: '14:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Friday', 'Saturday'], opens: '19:00', closes: '23:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday'], opens: '12:00', closes: '14:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday'], opens: '12:00', closes: '15:30' },
  ],
  servesCuisine: ['Cucina Piemontese', 'Cucina Italiana'],
  priceRange: '€€',
  currenciesAccepted: 'EUR',
  paymentAccepted: 'Cash, Credit Card, Debit Card',
  hasMap: 'https://maps.google.com/maps?q=Via+Arvier+14,+10141+Torino',
  sameAs: ['https://www.facebook.com/locandalacostanza/'],
  menu: 'https://www.locandalacostanza.it/#menu',
  acceptsReservations: 'True',
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Tavoli all\'aperto', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Cani ammessi', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Accessibile in sedia a rotelle', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Parcheggio gratuito', value: true },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="it" className={`${playfair.variable} ${inter.variable} ${lora.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <a href="#main-content" className="sr-only">
          Salta al contenuto principale
        </a>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
