import React, { useEffect, useRef, useState } from 'react';
import { AppRoute, PROFILE, SERVICES } from '../data/portfolio';
import { DoubleArrow } from './IndianMotifs';
import { ServiceDockVisual } from './ProjectVisual';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (path: string) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  menuOpen,
  setMenuOpen,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const ddRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [setMenuOpen]);

  const go = (e: React.MouseEvent, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setDropdownOpen(false);
    setMenuOpen(false);
    onNavigate(path);
  };

  const isSubpage = currentRoute.page !== 'home';

  return (
    <>
      <a className="sr" href="#main">
        Skip to content
      </a>

      <header className={`hd ${isSubpage ? 'solid' : ''}`} id="hd">
        <div className="wrap hd-in">
          <span className="logo-slot" aria-hidden="true" />

          <div className="hd-meta">
            <span className="small">
              <span className="live" />
              <b>{PROFILE.availability}</b>
              <br />
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </span>
            <span className="small">
              <b>{PROFILE.roleTitle}</b>
              <br />
              {PROFILE.location}
            </span>
          </div>

          <nav className="nav" aria-label="Main">
            <a
              href="/works"
              aria-current={
                currentRoute.page === 'works' || currentRoute.page === 'case-study'
                  ? 'page'
                  : undefined
              }
              onClick={(e) => go(e, '/works')}
            >
              Works
            </a>

            <div className={`dd ${dropdownOpen ? 'open' : ''}`} ref={ddRef}>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-controls="dd-services"
                aria-current={currentRoute.page === 'capabilities' ? 'page' : undefined}
                onClick={() => setDropdownOpen((v) => !v)}
              >
                Capabilities
                <svg className="chev" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="m2 3.5 3 3 3-3" />
                </svg>
              </button>

              <div className="dd-p" id="dd-services" role="menu">
                <div className="dd-list">
                  {SERVICES.map((srv, idx) => (
                    <a
                      key={srv.id}
                      href={`/capabilities/${srv.id}`}
                      role="menuitem"
                      className={activeServiceIdx === idx ? 'on' : ''}
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      onFocus={() => setActiveServiceIdx(idx)}
                      onClick={(e) => go(e, `/capabilities/${srv.id}`)}
                    >
                      <span className="dd-k mono tn">{srv.num}</span>
                      <span className="dd-t">
                        <b>{srv.title}</b>
                        <span>{srv.description}</span>
                      </span>
                      <span className="dd-ar" aria-hidden="true">
                        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
                        </svg>
                      </span>
                    </a>
                  ))}
                </div>

                <div className="dd-side">
                  <div className="dd-img">
                    <ServiceDockVisual service={SERVICES[activeServiceIdx]} />
                  </div>
                  <div className="dd-foot">
                    <a href="/about" className="tl" onClick={(e) => go(e, '/about')}>
                      View résumé
                    </a>
                    <a href="/contact" className="btn acc sm" onClick={(e) => go(e, '/contact')}>
                      <span>Get in touch</span>
                      <span className="ic">
                        <DoubleArrow />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="/about"
              aria-current={currentRoute.page === 'about' ? 'page' : undefined}
              onClick={(e) => go(e, '/about')}
            >
              About
            </a>
            <a href="/contact" aria-current={currentRoute.page === 'contact' ? 'page' : undefined} onClick={(e) => go(e, '/contact')}>
              Contact
            </a>
          </nav>

          <a href="/contact" className="btn acc sm" onClick={(e) => go(e, '/contact')}>
            <span>Get in touch</span>
            <span className="ic">
              <DoubleArrow />
            </span>
          </a>

          <button
            className="burger"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mnav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <i />
          </button>
        </div>
      </header>

      <div className="logo-bar" id="logo-bar">
        <div className="wrap">
          <a
            className="logo"
            href="/"
            aria-label="Anuj, home"
            onClick={(e) => go(e, '/')}
          >
            {PROFILE.shortName}
          </a>
        </div>
      </div>

      <div className={`mnav ${menuOpen ? 'open' : ''}`} id="mnav" aria-hidden={!menuOpen}>
        <nav className="mn-list" aria-label="Menu">
          <a href="/" className="mn-l" onClick={(e) => go(e, '/')}>
            <span>Home</span>
          </a>
          <a href="/works" className="mn-l" onClick={(e) => go(e, '/works')}>
            <span>Works</span>
            <sup className="tn">06</sup>
          </a>
          <a href="/capabilities" className="mn-l" onClick={(e) => go(e, '/capabilities')}>
            <span>Capabilities</span>
            <sup className="tn">05</sup>
          </a>
          <a href="/about" className="mn-l" onClick={(e) => go(e, '/about')}>
            <span>About &amp; Résumé</span>
          </a>
          <a href="/contact" className="mn-l" onClick={(e) => go(e, '/contact')}>
            <span>Contact</span>
          </a>
        </nav>

        <div className="mn-foot">
          <a href="/contact" className="btn acc" onClick={(e) => go(e, '/contact')}>
            <span>Get in touch</span>
            <span className="ic">
              <DoubleArrow />
            </span>
          </a>

          <div className="mn-meta">
            <div>
              <span className="mono">Location</span>
              <p>{PROFILE.location}</p>
            </div>
            <div>
              <span className="mono">Say hello</span>
              <p>
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              </p>
            </div>
          </div>

          <p className="mn-bk">
            <span className="live" />
            {PROFILE.availability}
          </p>
        </div>
      </div>
    </>
  );
};
