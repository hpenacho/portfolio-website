import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import styles from '../styles/Certificates.module.css';
import { credentials } from '../data/content';

const HOMEPAGE_CREDENTIAL_LIMIT = 5;


const N8N_BADGES = [
  {
    id: 'quickstart', position: 0, label: 'Quickstart', title: 'n8n Quickstart',
    kind: 'Course completion', date: '19 November 2026',
    description: 'An introductory course to get started with n8n and its workflow automation platform.',
    // Add the public URL for this exact badge when available.
    accredibleUrl: '',
  },
  {
    id: 'essentials', position: 1, label: 'Essentials', title: 'Essentials: Your First Workflows',
    kind: 'Course completion', date: '21 November 2026',
    description: 'Foundational learning focused on building your first workflows in n8n.',
    accredibleUrl: '',
  },
  {
    id: 'integrations', position: 2, label: 'Integrations', title: 'Integrations: APIs & Connected',
    kind: 'Course completion', date: '26 November 2026',
    description: 'Coursework centred on APIs and connecting services with n8n.',
    accredibleUrl: '',
  },
  {
    id: 'foundations', position: 3, label: 'Foundations Pathway', title: 'n8n Foundations Pathway',
    kind: 'Pathway completion', date: '28 November 2026',
    description: "The completion badge for n8n's Foundations Pathway.",
    accredibleUrl: '',
  },
  {
    id: 'in-practice', position: 4, label: 'In Practice', title: 'In Practice: AI, Testing & Best Practices',
    kind: 'Course completion', date: '28 November 2026',
    description: 'Practical learning around AI, testing and workflow best practices.',
    accredibleUrl: '',
  },
  {
    id: 'agents', position: 5, label: 'Introduction to Agents', title: 'Introduction to Agents',
    kind: 'Course completion', date: '1 December 2026',
    description: 'An introduction to working with AI agents in n8n.',
    accredibleUrl: '',
  },
];

function BadgeArtwork({ badge, className }) {
  const backgroundPosition = (badge.position / (N8N_BADGES.length - 1)) * 100 + '% center';
  return <span className={className} style={{ backgroundPosition }} aria-hidden="true" />;
}

function FeaturedN8n() {
  const [activeBadgeId, setActiveBadgeId] = useState(null);
  const featureRef = useRef(null);
  const activeBadge = N8N_BADGES.find(badge => badge.id === activeBadgeId) || null;

  useEffect(() => {
    if (!activeBadgeId) return undefined;

    const handleOutsidePointer = event => {
      if (featureRef.current && !featureRef.current.contains(event.target)) {
        setActiveBadgeId(null);
      }
    };
    const handleKeyDown = event => {
      if (event.key === 'Escape') setActiveBadgeId(null);
    };

    document.addEventListener('pointerdown', handleOutsidePointer);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeBadgeId]);

  const handleFeatureClick = event => {
    if (!event.target.closest('[data-n8n-badge-trigger]')) setActiveBadgeId(null);
  };

  return (
    <article
      ref={featureRef}
      className={styles.n8nFeature}
      onClick={handleFeatureClick}
      aria-label="Featured n8n learning achievements"
    >
      <div className={styles.n8nFeatureMain}>
        <div className={styles.n8nFeatureCopy}>
          <span className={styles.n8nFeatureEyebrow}>Featured learning</span>
          <h3 className={styles.n8nFeatureTitle}>n8n learning achievements</h3>
          <p className={styles.n8nFeatureDescription}>
            Six completed badges across n8n courses and the Foundations Pathway.
          </p>
          <div className={styles.n8nFeatureMeta}>
            <span className={styles.n8nMetaPill}><strong>6</strong> badges</span>
            <span className={styles.n8nMetaPill}>Nov–Dec 2026</span>
          </div>
        </div>

        <div className={styles.n8nBadgeArea}>
          <p className={styles.n8nInteractionHint}>
            <span className={styles.n8nHintIcon} aria-hidden="true">+</span>
            Hover and click a badge for details
          </p>
          <div className={styles.n8nBadgeGrid}>
            {N8N_BADGES.map(badge => {
              const selected = activeBadgeId === badge.id;
              return (
                <button
                  key={badge.id}
                  type="button"
                  className={styles.n8nBadgeButton}
                  data-n8n-badge-trigger
                  aria-label={'Show details for ' + badge.title}
                  aria-expanded={selected}
                  aria-controls="n8n-badge-details"
                  aria-pressed={selected}
                  onClick={() => setActiveBadgeId(current => current === badge.id ? null : badge.id)}
                >
                  <BadgeArtwork badge={badge} className={styles.n8nBadgeArt} />
                  <span className={styles.n8nBadgeLabel}>{badge.label}</span>
                  <span className={styles.n8nBadgeAffordance} aria-hidden="true">
                    {selected ? '−' : '+'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        id="n8n-badge-details"
        className={styles.n8nBadgeDetails + (activeBadge ? ' ' + styles.n8nBadgeDetailsOpen : '')}
        aria-hidden={!activeBadge}
      >
        {activeBadge && (
          <div className={styles.n8nBadgeDetailsContent} role="region" aria-live="polite">
            <BadgeArtwork badge={activeBadge} className={styles.n8nDetailArt} />
            <div className={styles.n8nDetailCopy}>
              <span className={styles.n8nDetailKind}>{activeBadge.kind}</span>
              <h4>{activeBadge.title}</h4>
              <p>{activeBadge.description}</p>
            </div>
            <span className={styles.n8nDetailDate}>{activeBadge.date}</span>
            {activeBadge.accredibleUrl ? (
              <a
                className={styles.n8nVerifyButton}
                href={activeBadge.accredibleUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={'Verify ' + activeBadge.title + ' on Accredible'}
                tabIndex={0}
              >
                Verify on Accredible <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <button
                type="button"
                className={styles.n8nVerifyButtonDisabled}
                disabled
                title="Add this badge's public Accredible URL in the N8N_BADGES data."
              >
                Verify on Accredible <span aria-hidden="true">↗</span>
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function CredentialRow({ item }) {
  const [ref, visible] = useReveal(0.08);

  const preview = item.certificateImage ? (
    <Image
      className={styles.certificateImage}
      src={item.certificateImage}
      alt={`${item.title} certificate preview`}
      width={480}
      height={340}
      sizes="(max-width: 390px) 68px, (max-width: 700px) 82px, 116px"
    />
  ) : (
    <span className={styles.previewFallback} aria-hidden="true">
      <span className={styles.previewMark}>{item.mark || '✓'}</span>
      <span>Certificate preview</span>
    </span>
  );

  const certificatePreview = item.certificateUrl ? (
    <a
      className={styles.previewFrame}
      href={item.certificateUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${item.title} certificate`}
    >
      {preview}
      <span className={styles.previewOpen} aria-hidden="true">↗</span>
    </a>
  ) : (
    <span className={styles.previewFrame}>{preview}</span>
  );

  return (
    <article ref={ref} className={`${styles.credential} ${visible ? styles.visible : ''}`}>
      {certificatePreview}
      <div className={styles.credentialCopy}>
        <h3>{item.title}</h3>
        <p className={styles.credentialMeta}>{item.issuer}<span aria-hidden="true"> · </span>{item.year}</p>
        <p className={styles.credentialDescription}>{item.description}</p>
      </div>
      {item.certificateUrl ? (
        <a
          className={styles.iconLink}
          href={item.certificateUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${item.title} certificate`}
        >
          ↗
        </a>
      ) : (
        <span className={styles.pendingIcon} aria-label="Certificate link not added">↗</span>
      )}
    </article>
  );
}

export default function Certificates({ archive = false, limit = HOMEPAGE_CREDENTIAL_LIMIT }) {
  const limitedCredentials = archive || limit === null
    ? credentials
    : credentials.slice(0, limit);
  // n8n Quickstart is represented in the featured badge collection above.
  const displayedCredentials = limitedCredentials.filter(item => item.title !== 'n8n Quickstart');
  const hasMore = !archive && credentials.length > limit;

  return (
    <section id="certificates" className={`${styles.section} ${archive ? styles.archiveSection : ''}`}>
      <div className="container">
        <div className={styles.sectionHeading}>
          <span className="eyebrow">Professional development</span>
          {archive ? (
            <h1 className={styles.heading}>Courses &amp; Certificates</h1>
          ) : (
            <h2 className={styles.heading}>Professional Development</h2>
          )}
          <p className={styles.intro}>
            {archive
              ? 'A collection of courses and certificates covering AI, integrations and workflow automation.'
              : 'Selected learning in AI, automation and integrations.'}
          </p>
        </div>

        <FeaturedN8n />

        <div className={styles.credentialList} id="certificate-list">
          {displayedCredentials.map(item => (
            <CredentialRow key={item.title} item={item} />
          ))}
        </div>

        {hasMore && (
          <div className={styles.viewAllWrap}>
            <Link className={styles.viewAllLink} href="/certificates">
              View all {credentials.length} certificates <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
