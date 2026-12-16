import Link from 'next/link';
import { person } from '../data/content';
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';
import styles from '../styles/Footer.module.css';

export default function Footer() {

  return (
    <footer id="contact" className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.info}>
            <span className={styles.eyebrow}>Get in touch</span>
            <h2 className={styles.title}>Let's work together</h2>
            <p className={styles.sub}>
              Whether you have a role in mind, have any business inquiries,
              or just want to say hi - I'd love to hear from you. I typically respond within 24 hours.
            </p>
            <div className={styles.contactLinks}>
              <a href={`mailto:${person.email}`} className={styles.contactItem}>
                <span className={styles.contactIcon}><MailIcon size={13} /></span>
                {person.email}
              </a>
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                <span className={styles.contactIcon}><LinkedInIcon size={13} /></span>
                linkedin.com/in/hugopenacho
              </a>
              <a href={person.github} target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                <span className={styles.contactIcon}><GitHubIcon size={13} /></span>
                github.com/hpenacho
              </a>
              <a href={person.cvUrl} download className={styles.contactItem}>
                <span className={styles.contactIcon}><DownloadIcon size={13} /></span>
                Download CV (PDF)
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© {new Date().getFullYear()} {person.name} · Built with Next.js</p>
          <p className={styles.copy}>This site uses cookieless, privacy-friendly analytics. No personal data is collected.</p>
          <Link href="/#hero" className={styles.topLink}>Back to top ↑</Link>
        </div>
      </div>
    </footer>
  );
}
