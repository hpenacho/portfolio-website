import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { n8nFeaturedBadges } from '../data/content';
import styles from '../styles/Certificates.module.css';

export default function N8nFeatured() {
  const [selectedId, setSelectedId] = useState(null);
  const sectionRef = useRef(null);
  const selectedBadge = n8nFeaturedBadges.find(badge => badge.id === selectedId);

  useEffect(() => {
    if (!selectedId) return undefined;

    const handlePointerDown = event => {
      if (sectionRef.current && !sectionRef.current.contains(event.target)) {
        setSelectedId(null);
      }
    };
    const handleKeyDown = event => {
      if (event.key === 'Escape') setSelectedId(null);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedId]);

  const toggleBadge = id => {
    setSelectedId(current => current === id ? null : id);
  };

  return (
    <article ref={sectionRef} className={styles.n8nFeature}>
      <div className={styles.n8nFeatureHeader}>
        <div className={styles.n8nFeatureIntro}>
          <span className={styles.n8nEyebrow}>Featured achievement</span>
          <h3>n8n Workflow Automation</h3>
          <p>Six course and pathway achievements · November–December 2026</p>
        </div>
        <span className={styles.n8nCount}>6 badges</span>
      </div>

      <div className={styles.n8nBadgeGrid} aria-label="n8n course badges">
        {n8nFeaturedBadges.map(badge => {
          const selected = badge.id === selectedId;
          return (
            <button
              key={badge.id}
              type="button"
              className={styles.n8nBadgeButton + (selected ? ' ' + styles.n8nBadgeSelected : '')}
              onClick={() => toggleBadge(badge.id)}
              aria-expanded={selected}
              aria-controls="n8n-badge-details"
              aria-label={`View details for ${badge.title}`}
            >
              <span className={styles.n8nBadgeImageWrap}>
                <Image
                  src={badge.image}
                  alt=""
                  width={180}
                  height={180}
                  sizes="(max-width: 700px) 42vw, 112px"
                  className={styles.n8nBadgeImage}
                />
                <span className={styles.n8nBadgePlus} aria-hidden="true">
                  {selected ? '−' : '+'}
                </span>
              </span>
              <span className={styles.n8nBadgeLabel}>{badge.shortTitle}</span>
            </button>
          );
        })}
      </div>

      <p className={styles.n8nInteractionHint}>
        <span aria-hidden="true">＋</span> Select a badge to explore the course
      </p>

      {selectedBadge && (
        <div id="n8n-badge-details" className={styles.n8nBadgeDetails}>
          <div className={styles.n8nBadgeDetailCopy}>
            <span className={styles.n8nDetailDate}>Completed {selectedBadge.completed}</span>
            <h4>{selectedBadge.title}</h4>
            <p>{selectedBadge.description}</p>
          </div>
          {selectedBadge.accredibleUrl ? (
            <a
              className={styles.n8nVerifyButton}
              href={selectedBadge.accredibleUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Verify on Accredible <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <button
              type="button"
              className={styles.n8nVerifyButton + ' ' + styles.n8nVerifyPending}
              disabled
              title="Add this badge's public Accredible URL in data/content.js"
            >
              Verify on Accredible <span aria-hidden="true">↗</span>
            </button>
          )}
        </div>
      )}
    </article>
  );
}
