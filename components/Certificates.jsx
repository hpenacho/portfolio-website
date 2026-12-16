import Image from 'next/image';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { LinkedInIcon } from './Icons';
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
  const [selectedBadgeId, setSelectedBadgeId] = useState(null);
  const [featuredRef, featuredVisible] = useReveal(0.08);
  const [badgesRef, badgesVisible] = useReveal(0.1);
  const modalRef = useRef(null);
  const lastBadgeTriggerRef = useRef(null);
  const touchStartRef = useRef(null);
  const selectedBadge = FeaturedContent.badges.find(badge => badge.id === selectedBadgeId) || null;

  useEffect(() => {
    if (!selectedBadgeId) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;

    document.body.style.overflow = 'hidden';

    modalRef.current?.focus();

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        setSelectedBadgeId(null);
        return;
      }

      if (event.key !== 'Tab' || !modalRef.current) return;

      const focusable = modalRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) {
        event.preventDefault();
        modalRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && (document.activeElement === first || document.activeElement === modalRef.current)) {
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
      document.removeEventListener('keydown', handleKeyDown);
      const focusTarget = lastBadgeTriggerRef.current || previouslyFocused;
      if (focusTarget && typeof focusTarget.focus === 'function') focusTarget.focus();
      lastBadgeTriggerRef.current = null;
    };
  }, [selectedBadgeId]);

  const handleFeaturedCardClick = event => {
    if (!event.target.closest('[data-badge-trigger]')) setSelectedBadgeId(null);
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

    if (Math.max(deltaX, deltaY) > 48) setSelectedBadgeId(null);
  };

  const availableCredentials = archive
    ? credentials
    : credentials.filter(item => item.title !== FeaturedContent.replacedCredentialTitle);
  const displayedCredentials = archive || limit === null
    ? availableCredentials
    : availableCredentials.slice(0, limit);
  const hasMore = !archive && displayedCredentials.length < availableCredentials.length;

  return (
    <section id="certificates" className={`${styles.section} ${archive ? styles.archiveSection : ''}`}>
      <div className="container-wide">
        <div className={styles.sectionHeading}>
          {archive ? (
            <h1 className={styles.heading}>{FeaturedContent.archiveHeading}</h1>
          ) : (
            <h2 className={styles.heading}>{FeaturedContent.sectionHeading}</h2>
          )}
        </div>

        {!archive && (
          <article
            ref={featuredRef}
            className={`${styles.featuredCard} ${featuredVisible ? styles.visible : ''}`}
            onClick={handleFeaturedCardClick}
            aria-label={FeaturedContent.featureAriaLabel}
          >
            <div className={styles.featuredCardMain}>
              <div className={styles.featuredCardHeader}>
                <div className={styles.featuredCardCopy}>
                  <div className={styles.featuredEyebrowRow}>
                    <span className={styles.featuredEyebrow}>{FeaturedContent.eyebrow}</span>
                    <div className={styles.featuredActions}>
                      <span className={styles.interactionCue}>
                        <span className={`${styles.interactionCueIcon} ${styles.plusIcon}`} aria-hidden="true">+</span>
                        {FeaturedContent.interactionHint}
                      </span>
                      <a
                        className={styles.linkedinPostLink}
                        href={FeaturedContent.linkedinPostUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View the n8n achievements post on LinkedIn"
                      >
                        <LinkedInIcon size={15} className={styles.linkedinIcon} />
                        {FeaturedContent.linkedinPostLabel}
                      </a>
                    </div>
                  </div>
                  <h3 className={styles.featuredTitle}>{FeaturedContent.heading}</h3>
                  <p className={styles.featuredDescription}>{FeaturedContent.summary}</p>
                </div>
              </div>

              <div className={styles.badgeArea}>
                <div ref={badgesRef} className={styles.badgeGrid} aria-label={FeaturedContent.badgeListAriaLabel}>
                  {FeaturedContent.badges.map((badge, index) => {
                    const selected = selectedBadgeId === badge.id;
                    return (
                      <button
                        key={badge.id}
                        type="button"
                        className={`${styles.badgeButton} ${badgesVisible ? styles.visible : ''}`}
                        style={{ transitionDelay: `${index * 0.07}s` }}
                        data-badge-trigger
                        aria-label={badge.buttonLabel}
                        aria-expanded={selected}
                        aria-controls="featured-badge-modal"
                        onClick={event => {
                          lastBadgeTriggerRef.current = event.currentTarget;
                          setSelectedBadgeId(current => current === badge.id ? null : badge.id);
                        }}
                      >
                        <span className={styles.badgeImageWrap}>
                          <Image
                            src={badge.image}
                            alt=""
                            width={400}
                            height={400}
                            sizes="(max-width: 700px) 176px, (max-width: 900px) 140px, 168px"
                            className={styles.badgeImage}
                          />
                          <span className={`${styles.badgeActionIndicator} ${styles.plusIcon}`} aria-hidden="true">+</span>
                        </span>
                        <span className={styles.badgeLabel}>{badge.label}</span>
                        {badge.typeLabel && (
                          <span className={styles.badgeTypeTag}>{badge.typeLabel}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {selectedBadge && typeof document !== 'undefined' && createPortal(
              <div
                className={styles.badgeModalBackdrop}
                onClick={() => setSelectedBadgeId(null)}
                onTouchStart={handleBadgeSwipeStart}
                onTouchEnd={handleBadgeSwipeEnd}
                onTouchCancel={() => { touchStartRef.current = null; }}
              >
                <div
                  ref={modalRef}
                  className={styles.badgeModal}
                  id="featured-badge-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="featured-badge-modal-title"
                  tabIndex={-1}
                  onClick={() => setSelectedBadgeId(null)}
                >
                  <button
                    type="button"
                    className={styles.modalClose}
                    aria-label="Close badge details"
                    onClick={() => setSelectedBadgeId(null)}
                  >
                    ×
                  </button>
                  <div className={styles.badgeModalHeader}>
                    <div className={styles.badgeModalArtwork}>
                      <Image
                        src={selectedBadge.image}
                        alt={selectedBadge.title}
                        width={240}
                        height={240}
                        sizes="(max-width: 700px) 112px, 226px"
                        className={styles.badgeModalImage}
                        priority
                      />
                    </div>

                    <div className={styles.badgeModalCopy}>
                      <span className={styles.detailKind}>{selectedBadge.kind}</span>
                      <h3 id="featured-badge-modal-title">{selectedBadge.title}</h3>
                      <p className={styles.badgeModalDate}>
                        {FeaturedContent.completedLabel} {selectedBadge.completed}
                      </p>
                      <p className={styles.detailIntroduction}>{selectedBadge.introduction}</p>
                    </div>
                  </div>

                  {selectedBadge.sections.length > 0 && (
                    <div className={styles.detailGroups}>
                      {selectedBadge.sections.map(section => (
                        <div className={styles.detailGroup} key={section.heading}>
                          <h4>{section.heading}</h4>
                          <ul>
                            {section.items.map(item => <li key={item}>{item}</li>)}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className={styles.badgeModalActions}>
                    {selectedBadge.accredibleUrl ? (
                      <a
                        className={styles.verifyButton}
                        href={selectedBadge.accredibleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {FeaturedContent.verifyLabel} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        className={styles.verifyButtonDisabled}
                        disabled
                        title={FeaturedContent.missingUrlHint}
                      >
                        {FeaturedContent.verifyLabel} <span aria-hidden="true">↗</span>
                      </button>
                    )}
                    <p className={styles.badgeModalHint}>{FeaturedContent.modalDismissHint}</p>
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
