import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import styles from '../styles/Certificates.module.css';
import { credentials, n8nFeaturedContent } from '../data/content';

const HOMEPAGE_CREDENTIAL_LIMIT = 5;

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
  const [activeN8nBadgeId, setActiveN8nBadgeId] = useState(null);
  const n8nFeatureRef = useRef(null);
  const activeN8nBadge = n8nFeaturedContent.badges.find(badge => badge.id === activeN8nBadgeId) || null;

  useEffect(() => {
    if (!activeN8nBadgeId) return undefined;

    const handleOutsidePointer = event => {
      if (n8nFeatureRef.current && !n8nFeatureRef.current.contains(event.target)) {
        setActiveN8nBadgeId(null);
      }
    };
    const handleKeyDown = event => {
      if (event.key === 'Escape') setActiveN8nBadgeId(null);
    };

    document.addEventListener('pointerdown', handleOutsidePointer);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeN8nBadgeId]);

  const handleN8nFeatureClick = event => {
    if (!event.target.closest('[data-n8n-badge-trigger]')) setActiveN8nBadgeId(null);
  };

  const availableCredentials = archive
    ? credentials
    : credentials.filter(item => item.title !== 'n8n Quickstart');
  const displayedCredentials = archive || limit === null
    ? availableCredentials
    : availableCredentials.slice(0, limit);
  const hasMore = !archive && displayedCredentials.length < availableCredentials.length;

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

        {!archive && (
          <article
            ref={n8nFeatureRef}
            className={styles.n8nFeature}
            onClick={handleN8nFeatureClick}
            aria-label={n8nFeaturedContent.featureAriaLabel}
          >
            <div className={styles.n8nFeatureMain}>
              <div className={styles.n8nFeatureHeader}>
                <div className={styles.n8nFeatureCopy}>
                  <span className={styles.n8nFeatureEyebrow}>{n8nFeaturedContent.eyebrow}</span>
                  <h3 className={styles.n8nFeatureTitle}>{n8nFeaturedContent.heading}</h3>
                  <p className={styles.n8nFeatureDescription}>{n8nFeaturedContent.summary}</p>
                </div>
                <div className={styles.n8nFeatureMeta}>
                  <span className={styles.n8nMetaPill}>
                    <strong>{n8nFeaturedContent.badges.length}</strong> {n8nFeaturedContent.badgeCountLabel}
                  </span>
                  <span className={styles.n8nMetaPill}>{n8nFeaturedContent.dateRange}</span>
                </div>
              </div>

              <div className={styles.n8nBadgeArea}>
                <p className={styles.n8nInteractionHint}>
                  <span className={styles.n8nHintIcon} aria-hidden="true">+</span>
                  {n8nFeaturedContent.interactionHint}
                </p>
                <div className={styles.n8nBadgeGrid} aria-label={n8nFeaturedContent.badgeListAriaLabel}>
                  {n8nFeaturedContent.badges.map(badge => {
                    const selected = activeN8nBadgeId === badge.id;
                    return (
                      <button
                        key={badge.id}
                        type="button"
                        className={styles.n8nBadgeButton}
                        data-n8n-badge-trigger
                        aria-label={badge.buttonLabel}
                        aria-expanded={selected}
                        aria-controls="n8n-badge-details"
                        aria-pressed={selected}
                        onClick={() => setActiveN8nBadgeId(current => current === badge.id ? null : badge.id)}
                      >
                        <span className={styles.n8nBadgeImageWrap}>
                          <Image
                            src={badge.image}
                            alt=""
                            width={180}
                            height={180}
                            sizes="(max-width: 700px) 44vw, 128px"
                            className={styles.n8nBadgeImage}
                          />
                          <span className={styles.n8nBadgePlus} aria-hidden="true">
                            {selected ? '−' : '+'}
                          </span>
                        </span>
                        <span className={styles.n8nBadgeLabel}>{badge.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div
              id="n8n-badge-details"
              className={styles.n8nBadgeDetails + (activeN8nBadge ? ' ' + styles.n8nBadgeDetailsOpen : '')}
              aria-hidden={!activeN8nBadge}
            >
              {activeN8nBadge && (
                <div className={styles.n8nBadgeDetailsContent} role="region" aria-live="polite">
                  <div className={styles.n8nDetailCopy}>
                    <span className={styles.n8nDetailKind}>{activeN8nBadge.kind}</span>
                    <h4>{activeN8nBadge.title}</h4>
                    <p className={styles.n8nDetailIntroduction}>{activeN8nBadge.introduction}</p>
                    {activeN8nBadge.sections.length > 0 && (
                      <div className={styles.n8nDetailSections}>
                        {activeN8nBadge.sections.map(section => (
                          <div className={styles.n8nDetailSection} key={section.heading}>
                            <h5>{section.heading}</h5>
                            <ul>
                              {section.items.map(item => <li key={item}>{item}</li>)}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className={styles.n8nDetailActions}>
                    <span className={styles.n8nDetailDate}>
                      {n8nFeaturedContent.completedLabel} {activeN8nBadge.completed}
                    </span>
                    {activeN8nBadge.accredibleUrl ? (
                      <a
                        className={styles.n8nVerifyButton}
                        href={activeN8nBadge.accredibleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {n8nFeaturedContent.verifyLabel} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        className={styles.n8nVerifyButtonDisabled}
                        disabled
                        title={n8nFeaturedContent.missingUrlHint}
                      >
                        {n8nFeaturedContent.verifyLabel} <span aria-hidden="true">↗</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </article>
        )}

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
