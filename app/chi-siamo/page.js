import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import data from '@/data/restaurant.json';
import styles from './chiSiamo.module.css';

export const metadata = {
  title: 'Chi Siamo',
  description:
    'La storia di Locanda La Costanza, trattoria piemontese nel cuore di Torino. Cucina autentica delle Langhe e del Monferrato, tradizione familiare dal 2008.',
  alternates: { canonical: '/chi-siamo' },
};

export default function ChiSiamoPage() {
  const { restaurant, social } = data;

  return (
    <>
      <Navbar restaurantName={restaurant.name} />

      <main id="main-content">
        {/* Hero */}
        <section className={styles.hero} aria-label="Chi siamo">
          <div className={styles.heroOverlay} aria-hidden="true" />
          <div className={styles.heroContent}>
            <span className={styles.pretitle}>La nostra storia</span>
            <h1 className={styles.heroTitle}>Chi Siamo</h1>
            <p className={styles.heroTagline}>
              Una trattoria nata dall&apos;amore per la cucina piemontese autentica.
            </p>
          </div>
        </section>

        {/* Storia */}
        <section className={styles.storiaSection} aria-label="La nostra storia">
          <div className="container">
            <div className={styles.storiaGrid}>
              <div className={styles.storiaImage} aria-hidden="true" />
              <div className={styles.storiaText}>
                <span className="section-label">Le origini</span>
                <h2 className={styles.storiaTitle}>Una cucina nata nelle Langhe</h2>
                <div className="gold-divider" />
                <p>
                  Locanda La Costanza nasce nel 2008 dalla passione di Carlo e Maria Vercelli, due fratelli cresciuti in una cascina delle Langhe dove la nonna Costanza — da cui il nome — cucinava ogni giorno con la stessa semplicità e dedizione di sempre.
                </p>
                <p>
                  Quando i due fratelli si trasferirono a Torino, portarono con sé quelle ricette scritte su foglietti ingialliti, annotate in margine con varianti stagionali, e nel marzo del 2008 aprirono le porte della trattoria in Via Arvier 14, nel quartiere Lucento.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Filosofia */}
        <section className={`${styles.filosofiaSection} section-alt`} aria-label="La nostra filosofia">
          <div className="container">
            <div className={styles.filosofiaHeader}>
              <span className="section-label">La nostra filosofia</span>
              <h2 className={styles.filosofiaTitle}>Cucina onesta</h2>
              <div className="gold-divider center" />
              <p className={styles.filosofiaIntro}>
                Nessuna reinvenzione. Nessun ingrediente esotico. Solo la cucina delle Langhe e del Monferrato portata in città con cura artigianale.
              </p>
            </div>

            <div className={styles.valoriGrid}>
              <ValoreCard
                icon={<IconGrano />}
                title="Materie prime fresche"
                desc="Il menù cambia con le stagioni: tartufo d'alba in autunno, asparagi bianchi in primavera, peperoni di Carmagnola in estate. Sempre con i produttori locali."
              />
              <ValoreCard
                icon={<IconMani />}
                title="Fatto a mano ogni giorno"
                desc="I tajarin vengono tirati a mano ogni mattina. Gli agnolotti del plin sono ripieni di tre carni. Il bunet della nonna è servito tiepido nel coccio."
              />
              <ValoreCard
                icon={<IconCuore />}
                title="Tradizione di famiglia"
                desc="Sedici anni dopo, Maria è ancora in cucina alle sette di mattina. Carlo accoglie gli ospiti come vecchi amici. Alcuni clienti vengono dal primo giorno."
              />
            </div>
          </div>
        </section>

        {/* Oggi */}
        <section className={styles.oggiSection} aria-label="Locanda oggi">
          <div className="container">
            <div className={styles.oggiGrid}>
              <div className={styles.oggiText}>
                <span className="section-label">Oggi</span>
                <h2 className={styles.oggiTitle}>Sedici anni di tavola imbandita</h2>
                <div className="gold-divider" />
                <p>
                  Dal 2008 a oggi, la trattoria è rimasta fedele a sé stessa. Il brasato al Barolo cuoce ancora per sei ore. Gli agnolotti del plin vengono riempiti con le stesse tre carni di sempre. La carta dei vini è cresciuta attorno ai grandi rossi piemontesi — Barolo, Barbaresco, Barbera d'Asti.
                </p>
                <p>
                  Alcuni clienti vengono dal primo giorno. Si siedono allo stesso tavolo, ordinano gli stessi piatti, e trovano ogni volta esattamente quello che cercano: un posto dove il tempo rallenta e la cucina racconta una storia vera.
                </p>
                <a href="/#menu" className={styles.oggiCta}>
                  Scopri il menù
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 8L22 12L18 16" /><path d="M2 12h20" />
                  </svg>
                </a>
              </div>
              <div className={styles.oggiStats}>
                <div className={styles.statCard}>
                  <span className={styles.statNumber}>2008</span>
                  <span className={styles.statLabel}>Anno di apertura</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statNumber}>100%</span>
                  <span className={styles.statLabel}>Pasta fatta a mano</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statNumber}>20–40€</span>
                  <span className={styles.statLabel}>Prezzo medio a persona</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statNumber}>2</span>
                  <span className={styles.statLabel}>Famiglie fondatrici</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={styles.ctaSection} aria-label="Prenota un tavolo">
          <div className="container">
            <div className={styles.ctaBox}>
              <p className={styles.ctaLabel}>Prenota il tuo tavolo</p>
              <h2 className={styles.ctaTitle}>Vieni a trovarci</h2>
              <p className={styles.ctaText}>
                Via Arvier 14, Torino · Le prenotazioni si effettuano per telefono
              </p>
              <a href="tel:+393758407900" className={styles.ctaBtn}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6 6l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                +39 375 840 7900
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer restaurant={restaurant} social={social} />
    </>
  );
}

function ValoreCard({ icon, title, desc }) {
  return (
    <div className={styles.valoreCard}>
      <div className={styles.valoreIcon} aria-hidden="true">{icon}</div>
      <h3 className={styles.valoreTitle}>{title}</h3>
      <p className={styles.valoreDesc}>{desc}</p>
    </div>
  );
}

function IconGrano() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22V12" /><path d="M12 12C12 8 9 4 5 4c0 4 3 8 7 8z" /><path d="M12 12c0-4 3-8 7-8-4 4-7 8-7 8z" /><path d="M5 20h14" />
    </svg>
  );
}

function IconMani() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" /><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" /><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" /><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </svg>
  );
}

function IconCuore() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}
