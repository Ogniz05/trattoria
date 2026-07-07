'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import styles from './hero.module.css';

export default function HeroSection({ name, tagline }) {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], prefersReduced ? ['0%', '0%'] : ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], prefersReduced ? [1, 1] : [1, 1.08]);

  const textY = useTransform(scrollYProgress, [0, 0.6], prefersReduced ? ['0%', '0%'] : ['0%', '-15%']);

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Benvenuto">
      {/* Parallax background */}
      <motion.div
        className={styles.bgLayer}
        style={{ y: bgY, scale }}
        aria-hidden="true"
      >
        <div className={styles.bgImage} />
        <div className={styles.bgOverlay} />
      </motion.div>

      {/* Grain texture overlay */}
      <div className={styles.grain} aria-hidden="true" />

      {/* Content */}
      <motion.div className={styles.content} style={{ y: textY, opacity }}>
        <motion.span
          className={styles.pretitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          Torino, Piemonte · Via Arvier 14
        </motion.span>

        <motion.div
          className={styles.ornament}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {name}
        </motion.h1>

        <motion.p
          className={styles.tagline}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {tagline}
        </motion.p>

        <motion.div
          className={styles.actions}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <a href="#menu" className={styles.btnPrimary}>
            Scopri il Menù
          </a>
          <a href="tel:+393758407900" className={styles.btnSecondary}>
            Chiama e Prenota
          </a>
        </motion.div>

        <motion.div
          className={styles.hoursStrip}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <span>Pranzo 12:00–14:30</span>
          <span className={styles.dot} aria-hidden="true" />
          <span>Cena 19:00–23:00</span>
          <span className={styles.dot} aria-hidden="true" />
          <span>20–40€ a persona</span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className={styles.scrollCue}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        aria-hidden="true"
      >
        <motion.div
          className={styles.scrollLine}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
