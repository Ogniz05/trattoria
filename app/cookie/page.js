import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import data from '@/data/restaurant.json';
import CookiePageClient from './CookiePageClient';

export const metadata = {
  title: 'Cookie Policy',
  description:
    "Informativa sui cookie del sito di Locanda La Costanza Trattoria, Torino. Scopri i cookie utilizzati e come gestire le tue preferenze.",
  alternates: { canonical: '/cookie' },
  robots: { index: false },
};

export default function CookiePage() {
  const { restaurant, social } = data;
  return (
    <>
      <Navbar restaurantName={restaurant.name} />
      <CookiePageClient />
      <Footer restaurant={restaurant} social={social} />
    </>
  );
}
