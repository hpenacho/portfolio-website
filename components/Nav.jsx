import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { person } from '../data/content';
import styles from '../styles/Nav.module.css';

const links = [
  { href: '#experience',      label: 'Experience' },
  { href: '#education',      label: 'Education' },
  { href: '#about',           label: 'About' },
  { href: '#recommendations', label: 'Recommendations' },
];

function ThemeToggle() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem('theme');
    } catch {
      // Ignore storage errors in restricted environments
    }
    const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const resolved = saved || preferred;
    setTheme(resolved);
    document.documentElement.setAttribute('data-theme', resolved);
  }, []);

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  return (
    <button className={styles.themeBtn} onClick={toggle} aria-label="Toggle colour theme">
      {theme === 'light' ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="5"/>
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
        </svg>
      )}
    </button>
  );
}

export default function Nav() {
  const router = useRouter();
  const homePath = router.pathname === '/';
  const sectionHref = id => homePath ? `#${id}` : `/#${id}`;
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    if (!homePath) {
      setActiveSection('');
      return;
    }

    const sections = [
      ...links.map(link => link.href.slice(1)),
      'contact',
    ]
      .map(id => document.getElementById(id))
      .filter(Boolean);

    let frameId = 0;

    const updateActiveSection = () => {
      const documentHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      const maxScrollY = Math.max(0, documentHeight - window.innerHeight);
      const isAtPageBottom = window.scrollY >= maxScrollY - 16;

      // The footer is the final destination and often cannot scroll up to
      // the same activation line as the taller content sections.
      if (isAtPageBottom) {
        setActiveSection(previous => (
          previous === 'contact' ? previous : 'contact'
        ));
        return;
      }

      const markerY = window.scrollY + 96;
      let currentSection = '';

      for (const section of sections) {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        if (sectionTop <= markerY) {
          currentSection = section.id;
        } else {
          break;
        }
      }

      setActiveSection(previous => (
        previous === currentSection ? previous : currentSection
      ));
    };

    const scheduleUpdate = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [homePath]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (!menuOpen) return () => { document.body.style.overflow = ''; };

    const handleKeyDown = event => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href={sectionHref("hero")} className={styles.brand}>
          <span className={styles.brandDot} />
            <span className={styles.brandFull}>{person.name}</span>
            <span className={styles.brandShort}>{person.initials}</span>
        </a>

        <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          {links.map(l => (
            <li key={l.href}>
              <a
                href={sectionHref(l.href.slice(1))}
                className={`${styles.link} ${activeSection === l.href.slice(1) ? styles.activeLink : ''}`}
                aria-current={activeSection === l.href.slice(1) ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.right}>
          <ThemeToggle />
          <a href={person.cvUrl} download className={styles.cvBtn}>Download CV</a>
          <a
            href={sectionHref('contact')}
            className={`${styles.hireBtn} ${activeSection === 'contact' ? styles.activeHireBtn : ''}`}
            aria-current={activeSection === 'contact' ? 'location' : undefined}
            onClick={() => setActiveSection('contact')}
          >
            Contact
          </a>
          <button
            className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
    <div
      className={`${styles.navBackdrop} ${menuOpen ? styles.open : ''}`}
      onClick={() => setMenuOpen(false)}
      aria-hidden="true"
    />
    </>
  );
}
