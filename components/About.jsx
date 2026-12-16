import { person } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';
import styles from '../styles/About.module.css';
import Image from 'next/image';

export default function About() {
  const [ref, visible] = useReveal();
  return (
    <section id="about" className={styles.section}>
      <div className="container-1000">
        <div className={styles.grid} ref={ref}>
          <div className={`${styles.avatarCol} ${visible ? styles.visible : ''}`}>
            <div className={styles.avatarFrame}>
              <Image
                src="/photo.jpg"
                alt={person.name}
                fill
                sizes="(max-width: 768px) 180px, 240px"
                style={{ objectFit: 'cover' }}
              />
              <span className={styles.avatarInit}>HP</span>
            </div>
            <div className={styles.socLinks}>
              <a href={person.github} target="_blank" rel="noopener noreferrer" className={styles.socLink}>
                <GitHubIcon size={14} />
                GitHub
              </a>
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socLink}>
                <LinkedInIcon size={14} />
                LinkedIn
              </a>
              <a href={`mailto:${person.email}`} className={styles.socLink}>
                <MailIcon size={14} />
                Email
              </a>
            </div>
          </div>

          <div className={`${styles.textCol} ${visible ? styles.visible : ''}`}>
            <span className="eyebrow">About me</span>
            <h2 className={`section-title ${styles.title}`}>The person behind the solutions.</h2>
            <div className={styles.bio}>
              {person.about.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
