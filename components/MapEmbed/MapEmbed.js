'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './mapembed.module.css';

const MAP_SRC =
  'https://maps.google.com/maps?q=Via+Arvier+14%2C+10141+Torino+TO&t=&z=16&ie=UTF8&iwloc=&output=embed';

const GMAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=Locanda+La+Costanza+Via+Arvier+14+Torino';

function IconPin() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 8L22 12L18 16" />
      <path d="M2 12h20" />
    </svg>
  );
}

export default function MapEmbed() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className={styles.wrapper}
      initial={{ opacity: 0, x: 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.mapContainer}>
        <div className={styles.mapFrame}>
          <iframe
            title="Mappa Locanda La Costanza — Via Arvier 14, Torino"
            src={MAP_SRC}
            className={styles.iframe}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            aria-label="Mappa interattiva: Locanda La Costanza, Via Arvier 14, Torino"
          />
        </div>

        <div className={styles.mapOverlayBadge} aria-hidden="true">
          <IconPin />
          <span>Via Arvier 14, Torino</span>
        </div>
      </div>

      <a
        href={GMAPS_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.directionsBtn}
      >
        <IconArrow />
        Apri in Google Maps
      </a>
    </motion.div>
  );
}
