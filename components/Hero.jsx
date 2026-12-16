import Image from 'next/image';
import { person, metrics } from '../data/content';
import { DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons';
import styles from '../styles/Hero.module.css';

function MetricIcon({ name }) {
  const iconProps = {
    width: '100%',
    height: '100%',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'building':
      return (
        <svg {...iconProps}>
          <path d="M3 21h18" />
          <path d="M5 21V6l7-3v18" />
          <path d="M12 9h7v12" />
          <path d="M8 8h1M8 12h1M8 16h1M15 12h1M15 16h1" />
        </svg>
      );
    case 'package':
      return (
        <svg {...iconProps}>
          <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="m4.3 7.7 7.7 4.4 7.7-4.4M12 12.1V21" />
          <path d="m8 5.3 8 4.5" />
        </svg>
      );
    case 'shield-check':
      return (
        <svg {...iconProps}>
          <path d="M12 3 20 6v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3Z" />
          <path d="m8.5 12 2.2 2.2 4.8-4.8" />
        </svg>
      );
    case 'timer':
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="13" r="8" />
          <path d="M12 9v4l2.5 1.5M9 2h6M12 5V2M19 6l1.5-1.5" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Hero() {
  const roles = person.roleLine
    ? person.roleLine.split('·').map(r => r.trim()).filter(Boolean)
    : [];
  const openToRoles = person.openToRoles || [];

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className={styles.dotGrid} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.cols}>
          <div className={styles.left}>
            {person.available && (
              <div className={styles.availBadge}>
                <span className={styles.availDot} />
                <span className={styles.availLabel}>{person.availableLabel}</span>
                <span className={styles.availSep}>· </span>
                <span className={styles.availNote}>{person.availableNote}</span>
              </div>
            )}

            <h1 className={styles.name}>{person.name}</h1>

            <p className={styles.roleLine}>
              {roles.map((role, idx) => (
                <span
                  key={role}
                  className={idx === 0 ? styles.rolePrimary : styles.roleSecondary}
                >
                  {role}
                </span>
              ))}
            </p>

            <p className={styles.valueProp}>{person.valueProp}</p>
            <p className={styles.proofLine}>{person.proofLine}</p>

            {openToRoles.length > 0 && (
              <div className={styles.roleTargets}>
                <p className={styles.roleTargetsLabel}>Open to opportunities in</p>
                <ul className={styles.roleTargetsList} aria-label="Target roles">
                  {openToRoles.map(role => (
                    <li key={role} className={styles.roleTarget}>{role}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className={styles.ctas}>
              <a href="#contact" className={styles.btnPrimary}>
                Contact me
              </a>
              <div className={styles.ctasRow}>
                <a href={person.cvUrl} download className={styles.btnSecondary}>
                  Download CV
                  <DownloadIcon size={13} strokeWidth={2.5} />
                </a>
                <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className={styles.btnIcon} title="LinkedIn" aria-label="LinkedIn">
                  <LinkedInIcon size={17} />
                </a>
                <a href={person.github} target="_blank" rel="noopener noreferrer" className={styles.btnIcon} title="GitHub" aria-label="GitHub">
                  <GitHubIcon size={17} />
                </a>
              </div>
            </div>
          </div>

          <div className={styles.right}>
            <div className={styles.photoWrap}>
              <Image
                src="/photo.jpg"
                alt={person.name}
                priority
                loading="eager"
                fetchPriority="high"
                fill
                sizes="(max-width: 768px) 140px, 320px"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>


        <div className={styles.metrics}>
          {metrics.map(m => (
            <div key={m.label} className={styles.metric}>
              <div className={styles.metricContent}>
                <div className={styles.metricTop}>
                  <span className={styles.metricValue}>
                    {m.qualifier && <span className={styles.metricQualifier}>{m.qualifier}</span>}
                    <span>{m.value}</span>
                  </span>
                  <span className={styles.metricIcon} aria-hidden="true">
                    <MetricIcon name={m.icon} />
                  </span>
                </div>
                <span className={styles.metricLabel}>{m.label}</span>
                {m.detail && <span className={styles.metricDetail}>{m.detail}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <div className={styles.scrollLine} />
        <span className={styles.scrollLabel}>scroll</span>
      </div>
    </section>
  );
}
