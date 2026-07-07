'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import styles from './menuimages.module.css';

const PAGES = [
  { src: '/menu/menu1.png', label: 'Menù — Pagina 1' },
  { src: '/menu/menu2.png', label: 'Menù — Pagina 2' },
  { src: '/menu/menu3.png', label: 'Menù — Pagina 3' },
  { src: '/menu/menu4.png', label: 'Menù — Pagina 4' },
];

function Lightbox({ page, onClose, onPrev, onNext, total, index }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      <motion.div
        className={styles.lightboxOverlay}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        aria-modal="true"
        role="dialog"
        aria-label={page.label}
      >
        <motion.div
          className={styles.lightboxContent}
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className={styles.lightboxClose} onClick={onClose} aria-label="Chiudi">
            ✕
          </button>

          <div className={styles.lightboxImage}>
            <Image
              src={page.src}
              alt={page.label}
              fill
              style={{ objectFit: 'contain' }}
              quality={90}
            />
          </div>

          <div className={styles.lightboxNav}>
            <button
              className={styles.navBtn}
              onClick={onPrev}
              disabled={index === 0}
              aria-label="Pagina precedente"
            >
              ←
            </button>
            <span className={styles.lightboxCounter}>
              {index + 1} / {total}
            </span>
            <button
              className={styles.navBtn}
              onClick={onNext}
              disabled={index === total - 1}
              aria-label="Pagina successiva"
            >
              →
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function MenuImages() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  const openLightbox = (i) => {
    setLightboxIndex(i);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = '';
  };

  const prev = () => setLightboxIndex((i) => Math.max(0, i - 1));
  const next = () => setLightboxIndex((i) => Math.min(PAGES.length - 1, i + 1));

  return (
    <div className={styles.wrapper}>
      <div className="container">
        <motion.div
          ref={headerRef}
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">La nostra cucina</span>
          <h2 className={styles.sectionTitle}>Il Menù</h2>
          <div className="gold-divider center" />
          <p className={styles.sectionDesc}>
            Cucina piemontese della tradizione. Ingredienti dal territorio,
            ricette tramandate di generazione in generazione.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {PAGES.map((page, i) => (
            <motion.button
              key={page.src}
              className={styles.card}
              onClick={() => openLightbox(i)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              aria-label={`Visualizza ${page.label}`}
            >
              <div className={styles.cardImage}>
                <Image
                  src={page.src}
                  alt={page.label}
                  fill
                  style={{ objectFit: 'cover' }}
                  quality={75}
                />
                <div className={styles.cardOverlay}>
                  <span className={styles.cardZoom}>⊕</span>
                </div>
              </div>
              <span className={styles.cardLabel}>{page.label}</span>
            </motion.button>
          ))}
        </div>

        <motion.p
          className={styles.footnote}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Prezzi IVA inclusa · Allergeni disponibili su richiesta · Menù stagionale
        </motion.p>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          page={PAGES[lightboxIndex]}
          index={lightboxIndex}
          total={PAGES.length}
          onClose={closeLightbox}
          onPrev={prev}
          onNext={next}
        />
      )}
    </div>
  );
}
