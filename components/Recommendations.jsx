import { person, recommendations } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { LinkedInIcon } from './Icons';
import styles from '../styles/Recommendations.module.css';

const avatarClass = {
  gold:  'avGold',
  coral: 'avCoral',
  sage:  'avSage',
  blue:  'avBlue',
};

function RecCard({ rec, index }) {
  const [ref, visible] = useReveal(0.08);
  return (
    <div
      ref={ref}
      className={`${styles.card} ${visible ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 0.07}s` }}
    >
      <span className={styles.qMark}>&ldquo;</span>
      <p className={styles.text}>{rec.shortText}</p>
      <div className={styles.author}>
        <div className={`${styles.avatar} ${styles[avatarClass[rec.color] || 'avGold']}`}>
          {rec.initials}
        </div>
        <div className={styles.authorText}>
          <p className={styles.name}>{rec.name}</p>
          <p className={styles.role}>{rec.role}</p>
        </div>
        <a
          href={rec.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.liLink}
          title="View on LinkedIn"
        >
          <LinkedInIcon size={12} />
        </a>
      </div>
    </div>
  );
}

export default function Recommendations() {
  return (
    <section id="recommendations" className={styles.section}>
      <div className="container-1000">
        <span className="eyebrow">Social proof</span>
        <h2 className="section-title">Trusted by the people I've worked with.</h2>
        <p className="section-sub">
          Recommendations from LinkedIn - from people I&apos;ve been lucky to work with.
        </p>

        <div className={styles.grid}>
          {recommendations.slice(0, 6).map((r, i) => (
            <RecCard key={r.name + i} rec={r} index={i} />
          ))}
        </div>

        <div className={styles.showMore}>
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.showMoreBtn}
          >
            View all {person.totalRecommendations} recommendations on LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}