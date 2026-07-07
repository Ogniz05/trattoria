import styles from './menucard.module.css';

export default function MenuCard({ item }) {
  return (
    <article className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.nameRow}>
          <h4 className={styles.name}>{item.name}</h4>
          {item.tag && (
            <span className={styles.tag}>{item.tag}</span>
          )}
        </div>
        <span className={styles.price}>{item.price}</span>
      </div>
      <p className={styles.desc}>{item.desc}</p>
    </article>
  );
}
