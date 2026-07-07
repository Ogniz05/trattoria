'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './menusection.module.css';

function MenuItem({ item }) {
  return (
    <div className={styles.item}>
      <div className={styles.itemMain}>
        <span className={styles.itemName}>
          {item.name}
          {item.frozen && <span className={styles.frozen} aria-label="potrebbe essere surgelato">*</span>}
        </span>
        <span className={styles.itemDots} aria-hidden="true" />
        <span className={styles.itemPrice}>{item.price}</span>
      </div>
      {item.desc && <p className={styles.itemDesc}>{item.desc}</p>}
    </div>
  );
}

function Category({ title, items, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className={styles.category}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <h3 className={styles.categoryTitle}>{title}</h3>
      <div className={styles.categoryItems}>
        {items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </motion.div>
  );
}

function Column({ label, children }) {
  return (
    <div className={styles.column}>
      <div className={styles.columnLabel}>
        <span>{label}</span>
      </div>
      {children}
    </div>
  );
}

export default function MenuSection({ menu }) {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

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
        </motion.div>

        {/* Terra | Mare */}
        <div className={styles.mainGrid}>
          <Column label="Terra">
            <Category title="Antipasti" items={menu.antipastiTerra} delay={0} />
            <Category title="Primi Piatti" items={menu.primiTerra} delay={0.05} />
            <Category title="Secondi" items={menu.secondiTerra} delay={0.1} />
          </Column>

          <div className={styles.divider} aria-hidden="true" />

          <Column label="Mare">
            <Category title="Antipasti" items={menu.antipastiMare} delay={0.05} />
            <Category title="Primo" items={menu.primiMare} delay={0.1} />
            <Category title="Secondi" items={menu.secondiMare} delay={0.15} />
          </Column>
        </div>

        {/* Contorni + Dolci full width */}
        <div className={styles.bottomGrid}>
          <Category title="Contorni" items={menu.contorni} delay={0} />
          <Category title="Dolci del Giorno — di nostra produzione" items={menu.dolci} delay={0.05} />
        </div>

        <motion.p
          className={styles.footnote}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Coperto € 2,00 · *Alimenti che potrebbero essere congelati/surgelati · Prezzi IVA inclusa
        </motion.p>
      </div>
    </div>
  );
}
