import data from '@/data/restaurant.json';
import Navbar from '@/components/Navbar/Navbar';
import HeroSection from '@/components/HeroSection/HeroSection';
import MenuSection from '@/components/MenuSection/MenuSection';
import GalleryGrid from '@/components/GalleryGrid/GalleryGrid';
import ContactSection from '@/components/ContactSection/ContactSection';
import MapEmbed from '@/components/MapEmbed/MapEmbed';
import Footer from '@/components/Footer/Footer';
import styles from './page.module.css';

export default function HomePage() {
  const { restaurant, menu, gallery, social } = data;

  return (
    <>
      <Navbar restaurantName={restaurant.name} />

      <main id="main-content">
        <HeroSection
          name={restaurant.name}
          tagline={restaurant.tagline}
        />

        <section id="menu" aria-label="Il Menù">
          <MenuSection menu={menu} />
        </section>

        <section id="galleria" aria-label="Galleria fotografica">
          <GalleryGrid images={gallery} />
        </section>

        <section id="contatti" aria-label="Contatti e prenotazioni">
          <div className={styles.contactGrid}>
            <ContactSection restaurant={restaurant} />
            <MapEmbed />
          </div>
        </section>
      </main>

      <Footer restaurant={restaurant} social={social} />
    </>
  );
}
