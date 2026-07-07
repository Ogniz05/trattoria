'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './contactsection.module.css';

const DAYS = [
  { key: 'monday',    label: 'Lunedì' },
  { key: 'tuesday',   label: 'Martedì' },
  { key: 'wednesday', label: 'Mercoledì' },
  { key: 'thursday',  label: 'Giovedì' },
  { key: 'friday',    label: 'Venerdì' },
  { key: 'saturday',  label: 'Sabato' },
  { key: 'sunday',    label: 'Domenica' },
];

export default function ContactSection({ restaurant }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className={styles.wrapper}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.inner}>
        <span className="section-label">
          Vieni a trovarci
        </span>
        <h2 className={styles.title}>Prenota un Tavolo</h2>
        <div className="gold-divider" />

        <p className={styles.subtitle}>
          Le prenotazioni si effettuano esclusivamente per telefono.
          Siamo felici di rispondere a qualsiasi domanda.
        </p>

        {/* Primary CTA — phone */}
        <a href={`tel:${restaurant.phone}`} className={styles.phoneCta}>
          <span className={styles.phoneIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6 6l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
          </span>
          <span className={styles.phoneNumber}>{restaurant.phone}</span>
        </a>

        <p className={styles.priceHint}>
          Prezzi medi: <strong>{restaurant.priceRange}</strong>
        </p>

        {/* Hours table */}
        <div className={styles.hoursBlock}>
          <h3 className={styles.hoursTitle}>Orari</h3>
          <table className={styles.hoursTable}>
            <tbody>
              {DAYS.map(({ key, label }) => {
                const day = restaurant.hours[key];
                return (
                  <tr key={key} className={styles.hoursRow}>
                    <td className={styles.hoursDay}>{label}</td>
                    <td className={styles.hoursTimes}>
                      {day.lunch}
                      {day.dinner ? (
                        <>
                          <span className={styles.hoursSep}>·</span>
                          {day.dinner}
                        </>
                      ) : (
                        <span className={styles.lunchOnly}>solo pranzo</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Feature badges */}
        <div className={styles.badges}>
          {['Tavoli all\'aperto', 'Cani ammessi', 'Accessibile', 'Parcheggio gratuito', 'Asporto'].map((f) => (
            <span key={f} className={styles.badge}>{f}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
