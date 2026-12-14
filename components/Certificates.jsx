import Image from 'next/image';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import styles from '../styles/Certificates.module.css';
import { credentials, FeaturedContent } from '../data/content';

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
  const badgeModalRef = useRef(null);
  const lastBadgeTriggerRef = useRef(null);
  const touchStartRef = useRef(null);
  const activeN8nBadge = FeaturedContent.badges.find(badge => badge.id === activeN8nBadgeId) || null;

  useEffect(() => {
    if (!activeN8nBadgeId) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    const appRoot = document.getElementById('__next');
    const previousAppFilter = appRoot?.style.filter || '';
    const previousAppTransition = appRoot?.style.transition || '';

    document.body.style.overflow = 'hidden';

    if (appRoot) {
      appRoot.style.transition = 'filter 260ms ease';
      appRoot.style.filter = 'blur(8px)';
    }

    badgeModalRef.current?.focus();

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        setActiveN8nBadgeId(null);
        return;
      }

      if (event.key !== 'Tab' || !badgeModalRef.current) return;

      const focusable = badgeModalRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) {
        event.preventDefault();
        badgeModalRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && (document.activeElement === first || document.activeElement === badgeModalRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (appRoot) {
        appRoot.style.filter = previousAppFilter;
        appRoot.style.transition = previousAppTransition;
      }
      document.removeEventListener('keydown', handleKeyDown);
      const focusTarget = lastBadgeTriggerRef.current || previouslyFocused;
      if (focusTarget && typeof focusTarget.focus === 'function') focusTarget.focus();
      lastBadgeTriggerRef.current = null;
    };
  }, [activeN8nBadgeId]);

  const handleN8nFeatureClick = event => {
    if (!event.target.closest('[data-n8n-badge-trigger]')) setActiveN8nBadgeId(null);
  };

  const handleBadgeSwipeStart = event => {
    const touch = event.changedTouches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleBadgeSwipeEnd = event => {
    if (!touchStartRef.current) return;
    const touch = event.changedTouches[0];
    const deltaX = Math.abs(touch.clientX - touchStartRef.current.x);
    const deltaY = Math.abs(touch.clientY - touchStartRef.current.y);
    touchStartRef.current = null;

    if (Math.max(deltaX, deltaY) > 48) setActiveN8nBadgeId(null);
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
            aria-label={FeaturedContent.featureAriaLabel}
          >
            <div className={styles.n8nFeatureMain}>
              <div className={styles.n8nFeatureHeader}>
                <div className={styles.n8nFeatureCopy}>
                  <span className={styles.n8nFeatureEyebrow}>{FeaturedContent.eyebrow}</span>
                  <h3 className={styles.n8nFeatureTitle}>{FeaturedContent.heading}</h3>
                  <p className={styles.n8nFeatureDescription}>{FeaturedContent.summary}</p>
                </div>
                <div className={styles.n8nFeatureMeta}>
                  <span className={styles.n8nMetaPill}>
                    <strong>{FeaturedContent.badges.length}</strong> {FeaturedContent.badgeCountLabel}
                  </span>
                  <span className={styles.n8nMetaPill}>{FeaturedContent.dateRange}</span>
                </div>
              </div>

              <div className={styles.n8nBadgeArea}>
                <p className={styles.n8nInteractionHint}>
                  <span className={styles.n8nHintIcon} aria-hidden="true">+</span>
                  {FeaturedContent.interactionHint}
                </p>
                <div className={styles.n8nBadgeGrid} aria-label={FeaturedContent.badgeListAriaLabel}>
                  {FeaturedContent.badges.map(badge => {
                    const selected = activeN8nBadgeId === badge.id;
                    return (
                      <button
                        key={badge.id}
                        type="button"
                        className={styles.n8nBadgeButton}
                        data-n8n-badge-trigger
                        aria-label={badge.buttonLabel}
                        aria-expanded={selected}
                        aria-controls="n8n-badge-modal"
                        aria-pressed={selected}
                        onClick={event => {
                          lastBadgeTriggerRef.current = event.currentTarget;
                          setActiveN8nBadgeId(current => current === badge.id ? null : badge.id);
                        }}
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

            {activeN8nBadge && typeof document !== 'undefined' && createPortal(
              <div
                className={styles.n8nBadgeModalBackdrop}
                onClick={() => setActiveN8nBadgeId(null)}
                onTouchStart={handleBadgeSwipeStart}
                onTouchEnd={handleBadgeSwipeEnd}
                onTouchCancel={() => { touchStartRef.current = null; }}
              >
                <div
                  ref={badgeModalRef}
                  className={styles.n8nBadgeModal}
                  id="n8n-badge-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="n8n-badge-modal-title"
                  tabIndex={-1}
                  onClick={() => setActiveN8nBadgeId(null)}
                >
                  <div className={styles.n8nBadgeModalHeader}>
                    <div className={styles.n8nBadgeModalArtwork}>
                      <Image
                        src={activeN8nBadge.image}
                        alt={activeN8nBadge.title}
                        width={240}
                        height={240}
                        sizes="(max-width: 700px) 112px, 210px"
                        className={styles.n8nBadgeModalImage}
                        priority
                      />
                    </div>

                    <div className={styles.n8nBadgeModalCopy}>
                      <span className={styles.n8nDetailKind}>{activeN8nBadge.kind}</span>
                      <h3 id="n8n-badge-modal-title">{activeN8nBadge.title}</h3>
                      <p className={styles.n8nBadgeModalDate}>
                        {FeaturedContent.completedLabel} {activeN8nBadge.completed}
                      </p>
                      <p className={styles.n8nDetailIntroduction}>{activeN8nBadge.introduction}</p>
                    </div>
                  </div>

                  {activeN8nBadge.sections.length > 0 && (
                    <div className={styles.n8nDetailSections}>
                      {activeN8nBadge.sections.map(section => (
                        <div className={styles.n8nDetailSection} key={section.heading}>
                          <h4>{section.heading}</h4>
                          <ul>
                            {section.items.map(item => <li key={item}>{item}</li>)}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className={styles.n8nBadgeModalActions}>
                    {activeN8nBadge.accredibleUrl ? (
                      <a
                        className={styles.n8nVerifyButton}
                        href={activeN8nBadge.accredibleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {FeaturedContent.verifyLabel} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        className={styles.n8nVerifyButtonDisabled}
                        disabled
                        title={FeaturedContent.missingUrlHint}
                      >
                        {FeaturedContent.verifyLabel} <span aria-hidden="true">↗</span>
                      </button>
                    )}
                    <p className={styles.n8nBadgeModalHint}>{FeaturedContent.modalDismissHint}</p>
                  </div>
                </div>
              </div>,
              document.body
            )}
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
