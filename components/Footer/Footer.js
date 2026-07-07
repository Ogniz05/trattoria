'use client';

import SocialLinks from '@/components/SocialLinks/SocialLinks';
import styles from './footer.module.css';

export default function Footer({ restaurant, social }) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} aria-label="Piè di pagina">
      <div className={styles.topBorder} aria-hidden="true">
        <div className={styles.topBorderLine} />
        <div className={styles.topBorderGem}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
            <polygon points="5,0 6.5,3.5 10,5 6.5,6.5 5,10 3.5,6.5 0,5 3.5,3.5" />
          </svg>
        </div>
        <div className={styles.topBorderLine} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <p className={styles.brandName}>{restaurant.name}</p>
          <p className={styles.brandTagline}>{restaurant.tagline}</p>
          <SocialLinks social={social} />
        </div>

        <nav className={styles.navCol} aria-label="Link rapidi">
          <h2 className={styles.colTitle}>Esplora</h2>
          <ul className={styles.colLinks}>
            <li><a href="#menu" className={styles.footerLink}>Il Menù</a></li>
            <li><a href="#galleria" className={styles.footerLink}>Galleria</a></li>
            <li><a href="/chi-siamo" className={styles.footerLink}>Chi Siamo</a></li>
            <li><a href="#contatti" className={styles.footerLink}>Prenota</a></li>
          </ul>
        </nav>

        <div className={styles.infoCol}>
          <h2 className={styles.colTitle}>Dove siamo</h2>
          <address className={styles.addressBlock}>
            <p>{restaurant.address}</p>
            <a href={`tel:${restaurant.phone}`} className={styles.footerLink}>
              {restaurant.phone}
            </a>
            <a href={`mailto:${restaurant.email}`} className={styles.footerLink}>
              {restaurant.email}
            </a>
          </address>
          <div className={styles.hours}>
            <span>Pranzo: 12:00–14:30 tutti i giorni</span>
            <span>Cena: 19:00–23:00 (lun, mer–sab)</span>
            <span>{restaurant.priceRange}</span>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomInner}`}>
          <p className={styles.copyright}>
            © {year} {restaurant.name}. Tutti i diritti riservati.
          </p>
          <div className={styles.legalLinks}>
            <a href="/privacy" className={styles.legalLink}>Privacy Policy</a>
            <span className={styles.separator} aria-hidden="true">·</span>
            <CookieSettingsButton className={styles.legalLink} />
          </div>
        </div>
      </div>
    </footer>
  );
}

function CookieSettingsButton({ className }) {
  const handleClick = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-cookie-settings'));
    }
  };
  return (
    <button onClick={handleClick} className={className} type="button">
      Cookie
    </button>
  );
}
