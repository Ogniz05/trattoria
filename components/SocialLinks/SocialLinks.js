import styles from './sociallinks.module.css';

const ICONS = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" width="20" height="20">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" width="20" height="20">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
};

export default function SocialLinks({ social, variant = 'default' }) {
  return (
    <ul className={`${styles.list} ${styles[variant]}`} aria-label="Seguici sui social">
      {social.map((item) => (
        <li key={item.name}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
            aria-label={`Seguici su ${item.name}`}
          >
            {ICONS[item.name] ?? item.name}
            {variant === 'withLabel' && (
              <span className={styles.label}>{item.name}</span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
