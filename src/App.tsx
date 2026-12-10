import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import {
  AboutPage,
  CapabilitiesPage,
  CaseStudyPage,
  ContactPage,
  WorksPage,
} from './components/Pages';
import {
  AboutSection,
  ClosingSection,
  FaqSection,
  Footer,
  ProcessSection,
  ResumeSection,
  ServicesSection,
  StatementSection,
  WorksSection,
} from './components/Sections';
import { PROFILE, PROJECTS, parseRoute } from './data/portfolio';

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');
  const [menuOpen, setMenuOpen] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorLabel, setCursorLabel] = useState('');

  const currentRoute = parseRoute(pathname);

  const navigate = useCallback((nextPath: string) => {
    const cleanTarget = nextPath || '/';
    setMenuOpen(false);
    setCursorLabel('');
    cursorRef.current?.classList.remove('lab', 'link');
    if (window.location.pathname !== cleanTarget) {
      window.history.pushState({}, '', cleanTarget);
    }
    setPathname(cleanTarget);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const onPop = () => {
      setPathname(window.location.pathname || '/');
      setMenuOpen(false);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const isHome = currentRoute.page === 'home';
    document.body.classList.toggle('ah-home', isHome);
    if (!isHome) {
      document.body.classList.remove('ah-past');
    }

    if (currentRoute.page === 'home') {
      document.title = `${PROFILE.shortName} — ${PROFILE.roleTitle} & Systems`;
    } else if (currentRoute.page === 'works') {
      document.title = `Works — ${PROFILE.fullName}`;
    } else if (currentRoute.page === 'case-study') {
      const p = PROJECTS.find((item) => item.id === currentRoute.slug);
      document.title = `${p?.title ?? 'Case Study'} — ${PROFILE.fullName}`;
    } else if (currentRoute.page === 'capabilities') {
      document.title = `Capabilities — ${PROFILE.fullName}`;
    } else if (currentRoute.page === 'about') {
      document.title = `About & Résumé — ${PROFILE.fullName}`;
    } else if (currentRoute.page === 'contact') {
      document.title = `Contact — ${PROFILE.fullName}`;
    }
  }, [currentRoute]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const updateScrollClasses = () => {
      const heroEl = document.getElementById('top');
      const headerEl = document.getElementById('hd');
      const footerEl = document.getElementById('ft');

      if (currentRoute.page === 'home' && heroEl) {
        const heroBottom = heroEl.getBoundingClientRect().bottom;
        const pastHero = heroBottom <= 140;
        document.body.classList.toggle('ah-past', pastHero);
        if (headerEl) {
          headerEl.classList.toggle('solid', pastHero);
        }
      } else if (headerEl) {
        document.body.classList.remove('ah-past');
        headerEl.classList.add('solid');
      }

      if (footerEl) {
        const ftTop = footerEl.getBoundingClientRect().top;
        document.body.classList.toggle('over-ft', ftTop < 120);
      }
    };

    updateScrollClasses();
    window.addEventListener('scroll', updateScrollClasses, { passive: true });
    window.addEventListener('resize', updateScrollClasses);
    return () => {
      window.removeEventListener('scroll', updateScrollClasses);
      window.removeEventListener('resize', updateScrollClasses);
    };
  }, [currentRoute.page]);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('.rv, .ln'));
    if (!targets.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' },
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('in');
      } else {
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const cur = cursorRef.current;
    if (!cur) return;

    let raf = 0;
    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;

    const tick = () => {
      cx += (mx - cx) * 0.24;
      cy += (my - cy) * 0.24;
      cur.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      cur.classList.add('on');

      const target = e.target as HTMLElement | null;
      const labEl = target?.closest('[data-cur]') as HTMLElement | null;
      const linkEl = target?.closest('a, button');

      if (labEl) {
        cur.classList.add('lab');
        cur.classList.remove('link');
        setCursorLabel(labEl.getAttribute('data-cur') || '');
      } else if (linkEl) {
        cur.classList.add('link');
        cur.classList.remove('lab');
        setCursorLabel('');
      } else {
        cur.classList.remove('link', 'lab');
        setCursorLabel('');
      }
    };

    const onLeave = () => cur.classList.remove('on');

    raf = requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <div className="cur" ref={cursorRef} aria-hidden="true">
        <span>{cursorLabel}</span>
      </div>

      <Header
        currentRoute={currentRoute}
        onNavigate={navigate}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main id="main">
        {currentRoute.page === 'home' && (
          <>
            <Hero onNavigate={navigate} onOpenMenu={() => setMenuOpen(true)} />
            <StatementSection onNavigate={navigate} />
            <WorksSection onNavigate={navigate} />
            <ServicesSection onNavigate={navigate} />
            <ProcessSection />
            <AboutSection onNavigate={navigate} />
            <ResumeSection />
            <FaqSection onNavigate={navigate} />
            <ClosingSection onNavigate={navigate} />
          </>
        )}

        {currentRoute.page === 'works' && <WorksPage onNavigate={navigate} />}
        {currentRoute.page === 'case-study' && (
          <CaseStudyPage slug={currentRoute.slug} onNavigate={navigate} />
        )}
        {currentRoute.page === 'capabilities' && (
          <CapabilitiesPage initialServiceId={currentRoute.serviceId} onNavigate={navigate} />
        )}
        {currentRoute.page === 'about' && <AboutPage onNavigate={navigate} />}
        {currentRoute.page === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </>
  );
}
