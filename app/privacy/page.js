import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import data from '@/data/restaurant.json';
import styles from './privacy.module.css';

export const metadata = {
  title: 'Privacy Policy',
  description:
    'Informativa sulla privacy ai sensi del GDPR per i visitatori del sito di Locanda La Costanza Trattoria, Torino.',
  alternates: { canonical: '/privacy' },
  robots: { index: false },
};

export default function PrivacyPage() {
  const { restaurant, social } = data;

  return (
    <>
      <Navbar restaurantName={restaurant.name} />
      <main id="main-content" className={styles.main}>
        <div className={styles.hero}>
          <div className="container">
            <span className="section-label">Informativa</span>
            <h1 className={styles.title}>Privacy Policy</h1>
            <p className={styles.subtitle}>
              Ai sensi del Regolamento UE 2016/679 (GDPR) e del D.Lgs. 196/2003 come modificato dal D.Lgs. 101/2018
            </p>
            <p className={styles.updated}>Ultimo aggiornamento: luglio 2025</p>
          </div>
        </div>

        <div className="container">
          <article className={styles.article}>

            <Section title="1. Titolare del trattamento">
              <p>Il titolare del trattamento dei dati personali è:</p>
              <address className={styles.address}>
                <strong>Locanda La Costanza</strong><br />
                Via Arvier, 14 — 10141 Torino (TO)<br />
                Telefono: <a href="tel:+393758407900">+39 375 840 7900</a><br />
                E-mail: <a href="mailto:Locandalacostanza@gmail.com">Locandalacostanza@gmail.com</a>
              </address>
            </Section>

            <Section title="2. Dati raccolti e finalità">
              <p>Il sito web di Locanda La Costanza (<em>locandalacostanza.it</em>) raccoglie i seguenti dati:</p>
              <ul className={styles.list}>
                <li><strong>Dati di navigazione:</strong> indirizzo IP, tipo di browser, pagine visitate, orario di accesso. Necessari per il funzionamento tecnico del sito.</li>
                <li><strong>Cookie tecnici:</strong> memorizzano le preferenze di sessione. Non richiedono consenso (obbligatori).</li>
                <li><strong>Cookie analitici (previo consenso):</strong> Google Analytics (anonimizzato) per analisi statistiche aggregate sul traffico.</li>
                <li><strong>Cookie di marketing (previo consenso):</strong> Facebook Pixel e strumenti analoghi per la promozione dei servizi.</li>
              </ul>
              <p>I dati non vengono utilizzati per decisioni automatizzate né per profilazione individuale.</p>
            </Section>

            <Section title="3. Base giuridica del trattamento">
              <ul className={styles.list}>
                <li><strong>Interesse legittimo</strong> (art. 6(1)(f) GDPR): dati di navigazione tecnica, sicurezza del sito.</li>
                <li><strong>Consenso</strong> (art. 6(1)(a) GDPR): cookie analitici e di marketing, da prestare tramite il banner cookie al primo accesso.</li>
                <li><strong>Adempimento obblighi legali</strong> (art. 6(1)(c) GDPR): conservazione di dati richiesta dalla normativa fiscale e contabile.</li>
              </ul>
            </Section>

            <Section title="4. Conservazione dei dati">
              <p>I dati di navigazione sono conservati per un massimo di <strong>12 mesi</strong> e poi cancellati automaticamente. Le preferenze cookie sono conservate per <strong>12 mesi</strong> sul dispositivo dell'utente tramite <em>localStorage</em>. Non conserviamo dati di pagamento.</p>
            </Section>

            <Section title="5. Destinatari dei dati">
              <p>I dati possono essere condivisi con:</p>
              <ul className={styles.list}>
                <li><strong>Vercel Inc.</strong> (hosting del sito): server in area UE/EEA.</li>
                <li><strong>Google LLC</strong> (Analytics, Maps): trasferimento extra-UE coperto da Standard Contractual Clauses.</li>
                <li><strong>Meta Platforms Ireland</strong> (Facebook Pixel, se consenso prestato): trasferimento extra-UE coperto da SCC.</li>
              </ul>
              <p>I dati non vengono venduti a terzi.</p>
            </Section>

            <Section title="6. Diritti dell'interessato">
              <p>Ai sensi degli artt. 15–22 GDPR, l'utente ha il diritto di:</p>
              <ul className={styles.list}>
                <li>Accedere ai dati che lo riguardano (art. 15)</li>
                <li>Richiedere la rettifica di dati inesatti (art. 16)</li>
                <li>Richiedere la cancellazione (<em>diritto all'oblio</em>) (art. 17)</li>
                <li>Richiedere la limitazione del trattamento (art. 18)</li>
                <li>Opporsi al trattamento (art. 21)</li>
                <li>Ricevere i dati in formato strutturato — portabilità (art. 20)</li>
                <li>Revocare il consenso in qualsiasi momento senza pregiudicare la liceità del trattamento precedente</li>
                <li>Proporre reclamo all'Autorità Garante per la Protezione dei Dati Personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">www.garanteprivacy.it</a>)</li>
              </ul>
              <p>Per esercitare i diritti, inviare richiesta a <a href="mailto:Locandalacostanza@gmail.com">Locandalacostanza@gmail.com</a>. Risponderemo entro 30 giorni.</p>
            </Section>

            <Section title="7. Cookie">
              <p>Per informazioni dettagliate sui cookie utilizzati dal sito, leggi la nostra <a href="/cookie">Cookie Policy</a>. Puoi modificare le preferenze in qualsiasi momento tramite il link <em>Cookie</em> nel footer.</p>
            </Section>

            <Section title="8. Modifiche alla presente informativa">
              <p>Il titolare si riserva il diritto di modificare questa informativa in qualsiasi momento. Le modifiche saranno pubblicate su questa pagina con aggiornamento della data in alto. Invitiamo gli utenti a consultare periodicamente questa sezione.</p>
            </Section>

          </article>
        </div>
      </main>
      <Footer restaurant={restaurant} social={social} />
    </>
  );
}

function Section({ title, children }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {children}
    </section>
  );
}
