'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './cookiebanner.module.css';

const CONSENT_KEY = 'llc_cookie_consent';

function readConsent() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeConsent(prefs) {
  localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...prefs, ts: Date.now() }));
}

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [prefs, setPrefs] = useState({ analytics: false, marketing: false });

  useEffect(() => {
    if (!readConsent()) setShowBanner(true);

    const openPanel = () => {
      const current = readConsent() || {};
      setPrefs({ analytics: !!current.analytics, marketing: !!current.marketing });
      setShowPanel(true);
      setShowBanner(false);
    };
    window.addEventListener('open-cookie-settings', openPanel);
    return () => window.removeEventListener('open-cookie-settings', openPanel);
  }, []);

  const acceptAll = useCallback(() => {
    writeConsent({ necessary: true, analytics: true, marketing: true });
    setShowBanner(false);
    setShowPanel(false);
  }, []);

  const rejectAll = useCallback(() => {
    writeConsent({ necessary: true, analytics: false, marketing: false });
    setShowBanner(false);
    setShowPanel(false);
  }, []);

  const saveCustom = useCallback(() => {
    writeConsent({ necessary: true, ...prefs });
    setShowBanner(false);
    setShowPanel(false);
  }, [prefs]);

  const closePanel = useCallback(() => {
    setShowPanel(false);
    if (!readConsent()) setShowBanner(true);
  }, []);

  return (
    <>
      {showBanner && !showPanel && (
        <div className={styles.banner} role="dialog" aria-label="Consenso cookie" aria-live="polite">
          <div className={styles.bannerInner}>
            <div className={styles.bannerText}>
              <p className={styles.bannerTitle}>Rispettiamo la tua privacy</p>
              <p className={styles.bannerDesc}>
                Usiamo cookie per migliorare la tua esperienza sul sito.{' '}
                <a href="/cookie" className={styles.bannerLink}>Cookie Policy</a>
                {' '}·{' '}
                <a href="/privacy" className={styles.bannerLink}>Privacy Policy</a>
              </p>
            </div>
            <div className={styles.bannerActions}>
              <button
                onClick={() => {
                  const current = readConsent() || {};
                  setPrefs({ analytics: !!current.analytics, marketing: !!current.marketing });
                  setShowPanel(true);
                  setShowBanner(false);
                }}
                className={styles.btnCustomize}
              >
                Personalizza
              </button>
              <button onClick={rejectAll} className={styles.btnReject}>
                Solo necessari
              </button>
              <button onClick={acceptAll} className={styles.btnAccept}>
                Accetta tutti
              </button>
            </div>
          </div>
        </div>
      )}

      {showPanel && (
        <>
          <div className={styles.overlay} onClick={closePanel} aria-hidden="true" />
          <div
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Preferenze cookie"
          >
            <div className={styles.panelHeader}>
              <div>
                <p className={styles.panelEyebrow}>Privacy</p>
                <h2 className={styles.panelTitle}>Preferenze cookie</h2>
              </div>
              <button className={styles.panelClose} onClick={closePanel} aria-label="Chiudi pannello">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className={styles.panelBody}>
              <p className={styles.panelIntro}>
                Gestisci le tue preferenze. I cookie necessari non possono essere disattivati — sono essenziali per il funzionamento del sito.
              </p>

              <div className={styles.cookieList}>
                <CookieRow
                  name="Cookie necessari"
                  desc="Memorizzano le preferenze di sessione. Non raccolgono dati personali identificabili."
                  active={true}
                  disabled={true}
                />
                <CookieRow
                  name="Cookie analitici"
                  desc="Ci aiutano a capire come utilizzi il sito tramite statistiche anonime (es. Google Analytics)."
                  active={prefs.analytics}
                  onChange={(v) => setPrefs((p) => ({ ...p, analytics: v }))}
                />
                <CookieRow
                  name="Cookie di marketing"
                  desc="Utilizzati per mostrarti contenuti pubblicitari pertinenti (es. Facebook Pixel, Google Ads)."
                  active={prefs.marketing}
                  onChange={(v) => setPrefs((p) => ({ ...p, marketing: v }))}
                />
              </div>
            </div>

            <div className={styles.panelFooter}>
              <button onClick={rejectAll} className={styles.btnRejectPanel}>
                Solo necessari
              </button>
              <div className={styles.panelFooterRight}>
                <button onClick={saveCustom} className={styles.btnSave}>
                  Salva preferenze
                </button>
                <button onClick={acceptAll} className={styles.btnAcceptPanel}>
                  Accetta tutti
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

function CookieRow({ name, desc, active, disabled, onChange }) {
  return (
    <div className={styles.cookieRow}>
      <div className={styles.cookieInfo}>
        <span className={styles.cookieName}>{name}</span>
        <span className={styles.cookieDesc}>{desc}</span>
      </div>
      <button
        className={`${styles.toggle} ${active ? styles.toggleOn : ''} ${disabled ? styles.toggleDisabled : ''}`}
        onClick={disabled ? undefined : () => onChange?.(!active)}
        aria-pressed={active}
        role="switch"
        aria-label={`${name}: ${active ? 'attivi' : 'disattivi'}`}
        disabled={disabled}
        tabIndex={disabled ? -1 : 0}
      >
        <span className={styles.toggleThumb} />
        <span className="sr-only">{active ? 'Attivo' : 'Disattivo'}</span>
      </button>
    </div>
  );
}
