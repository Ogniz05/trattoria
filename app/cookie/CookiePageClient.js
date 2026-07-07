'use client';

import styles from './cookie.module.css';

export default function CookiePageClient() {
  const openSettings = () => {
    window.dispatchEvent(new CustomEvent('open-cookie-settings'));
  };

  return (
    <main id="main-content" className={styles.main}>
      <div className={styles.hero}>
        <div className="container">
          <span className="section-label">Informativa</span>
          <h1 className={styles.title}>Cookie Policy</h1>
          <p className={styles.subtitle}>
            Informativa sull&apos;uso dei cookie ai sensi dell&apos;art. 122 del D.Lgs. 196/2003 e del Provvedimento del Garante Privacy dell&apos;8 maggio 2014
          </p>
          <p className={styles.updated}>Ultimo aggiornamento: luglio 2025</p>
        </div>
      </div>

      <div className="container">
        <article className={styles.article}>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Cosa sono i cookie</h2>
            <p>I cookie sono piccoli file di testo che i siti web visitati dall&apos;utente inviano al suo terminale (computer, tablet, smartphone), dove vengono memorizzati per essere ritrasmessi agli stessi siti alla visita successiva.</p>
            <p>Questo sito utilizza <em>localStorage</em> (tecnologia analoga ai cookie) per memorizzare le preferenze di consenso dell&apos;utente.</p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Tipologie di cookie utilizzati</h2>
            <div className={styles.cookieTable}>
              <div className={`${styles.cookieTableRow} ${styles.cookieTableHeader}`}>
                <div>Nome / Categoria</div>
                <div>Finalità</div>
                <div>Durata</div>
                <div>Consenso</div>
              </div>
              <CookieRow name="llc_cookie_consent" category="Tecnico" purpose="Memorizza le preferenze di consenso cookie dell'utente" duration="12 mesi" consent="Non richiesto" />
              <CookieRow name="_ga, _ga_*" category="Analitico" purpose="Google Analytics — statistiche di traffico anonimizzate" duration="2 anni" consent="Richiesto" />
              <CookieRow name="_fbp" category="Marketing" purpose="Facebook Pixel — promozione e remarketing" duration="3 mesi" consent="Richiesto" />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Cookie necessari (tecnici)</h2>
            <p>I cookie tecnici sono necessari per il corretto funzionamento del sito. Non richiedono il consenso dell&apos;utente ai sensi dell&apos;art. 122 co. 1 del Codice Privacy. Non raccolgono informazioni personali identificabili.</p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Cookie analitici</h2>
            <p>Utilizziamo Google Analytics con anonimizzazione dell&apos;indirizzo IP per analizzare il traffico del sito in forma aggregata e anonima. Per maggiori informazioni: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy Google</a>.</p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Cookie di marketing</h2>
            <p>Il Facebook Pixel ci permette di misurare l&apos;efficacia delle campagne pubblicitarie. Per maggiori informazioni: <a href="https://www.facebook.com/policy/cookies/" target="_blank" rel="noopener noreferrer">Cookie Policy Facebook</a>.</p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Gestione delle preferenze</h2>
            <p>Puoi modificare le tue preferenze in qualsiasi momento:</p>
            <ul className={styles.list}>
              <li>Tramite il pannello di gestione cookie del sito, cliccando il pulsante qui sotto.</li>
              <li>Tramite le impostazioni del tuo browser (blocco generalizzato dei cookie).</li>
              <li>Google Analytics Opt-out: <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">tools.google.com/dlpage/gaoptout</a></li>
            </ul>
            <button onClick={openSettings} className={styles.settingsBtn}>
              Gestisci preferenze cookie
            </button>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Blocco tramite browser</h2>
            <ul className={styles.list}>
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Chrome</a></li>
              <li><a href="https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer">Firefox</a></li>
              <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471" target="_blank" rel="noopener noreferrer">Safari</a></li>
              <li><a href="https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Contatti</h2>
            <p>Per qualsiasi domanda: <a href="mailto:Locandalacostanza@gmail.com">Locandalacostanza@gmail.com</a></p>
          </section>

        </article>
      </div>
    </main>
  );
}

function CookieRow({ name, category, purpose, duration, consent }) {
  return (
    <div className={styles.cookieTableRow}>
      <div>
        <code className={styles.cookieName}>{name}</code>
        <span className={styles.cookieCategory}>{category}</span>
      </div>
      <div className={styles.cookiePurpose}>{purpose}</div>
      <div className={styles.cookieDuration}>{duration}</div>
      <div>
        <span className={`${styles.consentBadge} ${consent === 'Non richiesto' ? styles.consentNo : styles.consentYes}`}>
          {consent}
        </span>
      </div>
    </div>
  );
}
