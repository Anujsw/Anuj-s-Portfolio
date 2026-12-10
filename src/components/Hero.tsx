import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onNavigate: (path: string) => void;
  onOpenMenu: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, onOpenMenu }) => {
  const [entered, setEntered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const tagORef = useRef<HTMLSpanElement>(null);
  const tagCRef = useRef<HTMLSpanElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const fitName = () => {
      const n = heroRef.current;
      const r = stageRef.current;
      const p = panelRef.current;
      const a = nameRef.current;
      const l = logoRef.current;
      if (!n || !r || !p || !a || !l) return;

      const isDesktop = window.innerWidth > 900;
      const isTablet = window.innerWidth > 640 && window.innerWidth <= 900;
      const padLeft = parseFloat(getComputedStyle(l).left) || 28;
      const panelRight = parseFloat(getComputedStyle(p).right) || 12;
      const availWidth = isDesktop
        ? n.clientWidth - p.offsetWidth - panelRight * 2 - padLeft * 0.6
        : isTablet
          ? r.clientWidth * 0.66
          : r.clientWidth * 0.72;

      a.style.fontSize = '100px';
      const rect = a.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const topPos = isDesktop ? padLeft + 88 : isTablet ? 76 : 74;
      const maxH = isDesktop ? n.clientHeight - topPos - 220 : 10000;
      const targetH = isDesktop
        ? Math.min(n.clientHeight * 0.5, maxH)
        : r.clientHeight * (isTablet ? 0.3 : 0.27);

      const computedSize = Math.min(
        (100 * (availWidth - 2 * padLeft)) / rect.width,
        (100 * targetH) / rect.height,
      );

      a.style.fontSize = `${computedSize}px`;
      a.style.left = `${padLeft}px`;
      a.style.top = `${topPos}px`;

      const updatedRect = a.getBoundingClientRect();
      const stageRect = r.getBoundingClientRect();

      if (tagORef.current) {
        tagORef.current.style.left = `${padLeft}px`;
        tagORef.current.style.top = `${topPos - 18}px`;
      }
      if (tagCRef.current) {
        tagCRef.current.style.left = `${updatedRect.right - stageRect.left - 34}px`;
        tagCRef.current.style.top = `${updatedRect.bottom - stageRect.top + 8}px`;
      }
    };

    fitName();
    if (document.fonts) {
      document.fonts.load('800 100px "Big Shoulders"').then(fitName, fitName);
    }
    window.addEventListener('resize', fitName);
    return () => window.removeEventListener('resize', fitName);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 16, y: ny * 8 });
  };

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className={`ahw ${entered ? 'is-in' : ''}`} id="top">
      <section
        className="ah-hero"
        ref={heroRef}
        aria-label="Introduction"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <div className="ah-stagebox" ref={stageRef}>
          <div className="ah-glow" />
          <div className="ah-haze" />

          <div className="ah-clip">
            <h1
              className="ah-name"
              ref={nameRef}
              aria-label="Anuj Wadnere, AI and Data Science Engineer"
            >
              <span aria-hidden="true">A</span>
              <span aria-hidden="true">n</span>
              <span aria-hidden="true">u</span>
              <span aria-hidden="true">j</span>
            </h1>
            <span className="ah-tag" ref={tagORef} aria-hidden="true">
              &lt;h1&gt;
            </span>
            <span className="ah-tag" ref={tagCRef} aria-hidden="true">
              &lt;/h1&gt;
            </span>
          </div>

          <div className="ah-portrait-wrap">
            <div className="ah-portrait-frame">
              <div
                className="ah-portrait-cutout"
                style={{
                  transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0) rotateY(${tilt.x * 0.2}deg)`,
                  transition: 'transform 0.35s cubic-bezier(.16,1,.3,1)',
                }}
              >
                <img
                  src={PROFILE.animeHero}
                  alt="Illustrated avatar of Anuj Sanjay Wadnere"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          <a
            className="ah-logo"
            href="/"
            ref={logoRef}
            onClick={(e) => handleNavClick(e, '/')}
          >
            <img
              className="ah-logo-av"
              src={PROFILE.animeAvatar}
              alt=""
              width={34}
              height={34}
              referrerPolicy="no-referrer"
            />
            {PROFILE.shortName}
          </a>

          <button
            className="ah-menu"
            type="button"
            aria-label="Open menu"
            onClick={onOpenMenu}
          >
            <i />
            <i />
          </button>

          <div className="ah-lede ah-fade" style={{ transitionDelay: '.45s' }}>
            <p className="ah-role">
              <i />
              {PROFILE.roleTitle}
            </p>
            <div className="ah-actions">
              <a
                className="ah-cta"
                href="/works"
                onClick={(e) => handleNavClick(e, '/works')}
              >
                View my work
                <span className="ah-arw">
                  <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
                    <path d="M1 6h12M8 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
                    <path d="M1 6h12M8 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
              </a>
              <a
                className="ah-link"
                href="/contact"
                onClick={(e) => handleNavClick(e, '/contact')}
              >
                Get in touch
              </a>
            </div>

            <div className="ah-proof">
              <div className="ah-faces" aria-hidden="true">
                <span>AI</span>
                <span>CV</span>
                <span>SQL</span>
                <span>IoT</span>
                <span>+6</span>
              </div>
              <p>
                3 internships &amp; Govt. of India
                <br />
                IoT copyright registration
              </p>
            </div>
          </div>
        </div>

        <aside className="ah-panel" ref={panelRef}>
          <div className="ah-pbody">
            <p className="ah-intro">
              Hi, I&apos;m <em>Anuj</em>. I build <em>real-time AI</em>, computer vision and data systems.
            </p>

            <ul className="ah-traits">
              <li>YOLOv8 &amp; OpenCV computer vision</li>
              <li>Python, SQL &amp; ETL data workflows</li>
              <li>ESP32 &amp; Arduino IoT automation</li>
            </ul>

            <div className="ah-cv">
              <p>Résumé</p>
              <a
                className="ah-cv-card"
                href={PROFILE.primaryCvUrl}
                download="Anuj-Sanjay-Wadnere-CV.pdf"
              >
                <span className="ah-cv-tx">
                  <b>{PROFILE.fullName}</b>
                  <span>AI &amp; Data Science · Data Eng. Intern</span>
                </span>
                <span className="ah-cv-btn">
                  Download CV
                  <span className="ah-arw">
                    <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
                      <path d="M1 6h12M8 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
                      <path d="M1 6h12M8 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </span>
                </span>
              </a>
              <a
                className="ah-cv-view"
                href="/about"
                onClick={(e) => handleNavClick(e, '/about')}
              >
                View Full Résumé &amp; Bio →
              </a>
            </div>

            <div className="ah-pfoot">
              <div className="ah-avail">
                <p className="ah-label">
                  <i />
                  Available for work
                </p>
                <p className="ah-when">{PROFILE.availabilityShort}</p>
              </div>
            </div>
          </div>
        </aside>

        <nav className="ah-pnav" aria-label="Main">
          <a href="/works" onClick={(e) => handleNavClick(e, '/works')}>
            Work
          </a>
          <a href="/about" onClick={(e) => handleNavClick(e, '/about')}>
            About
          </a>
          <a href="/capabilities" onClick={(e) => handleNavClick(e, '/capabilities')}>
            Skills
          </a>
          <a href="/contact" onClick={(e) => handleNavClick(e, '/contact')}>
            Contact
          </a>
        </nav>
      </section>
    </div>
  );
};
