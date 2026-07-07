'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './contactform.module.css';

const FORMSPREE = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'https://formspree.io/f/XXXXXXXX';

const DAYS = [
  { key: 'monday',    label: 'Lunedì' },
  { key: 'tuesday',   label: 'Martedì' },
  { key: 'wednesday', label: 'Mercoledì' },
  { key: 'thursday',  label: 'Giovedì' },
  { key: 'friday',    label: 'Venerdì' },
  { key: 'saturday',  label: 'Sabato' },
  { key: 'sunday',    label: 'Domenica' },
];

export default function ContactForm({ restaurant }) {
  const [status, setStatus] = useState('idle');
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <motion.div
      ref={ref}
      className={styles.wrapper}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.inner}>
        <span className="section-label" style={{ color: 'var(--color-oro)' }}>
          Scrivici
        </span>
        <h2 className={styles.title}>Prenota un Tavolo</h2>
        <div className="gold-divider" />
        <p className={styles.subtitle}>
          Per prenotazioni e informazioni, compilate il modulo o chiamateci
          direttamente al{' '}
          <a href={`tel:${restaurant.phone}`} className={styles.phoneLink}>
            {restaurant.phone}
          </a>
          .
        </p>

        {status === 'success' ? (
          <motion.div
            className={styles.successMsg}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <span className={styles.successIcon}>✓</span>
            <p>Grazie! Il tuo messaggio è stato inviato. Ti ricontatteremo presto.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="name" className={styles.label}>
                  Nome e Cognome <span aria-hidden="true">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="Mario Rossi"
                  required
                  autoComplete="name"
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="phone" className={styles.label}>
                  Telefono
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="+39 375 840 7900"
                  autoComplete="tel"
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={styles.input}
                placeholder="mario@esempio.it"
                required
                autoComplete="email"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="message" className={styles.label}>
                Messaggio <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                className={styles.textarea}
                placeholder="Data desiderata, numero di persone, eventuali richieste speciali..."
                rows={5}
                required
              />
            </div>

            {status === 'error' && (
              <p className={styles.errorMsg} role="alert">
                Errore nell&apos;invio. Riprova o chiamaci direttamente.
              </p>
            )}

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={status === 'sending'}
              aria-busy={status === 'sending'}
            >
              {status === 'sending' && (
                <span className={styles.spinner} aria-hidden="true" />
              )}
              {status === 'sending' ? 'Invio in corso...' : 'Invia Messaggio'}
            </button>

            <p className={styles.required}>
              <span aria-hidden="true">*</span> Campi obbligatori
            </p>
          </form>
        )}

        {/* Per-day hours table */}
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
          {['Tavoli all\'aperto', 'Cani ammessi', 'Accessibile', 'Parcheggio gratuito'].map((f) => (
            <span key={f} className={styles.badge}>{f}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
