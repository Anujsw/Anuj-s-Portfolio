import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  FAQ_ITEMS,
  PROCESS_CARDS,
  PROFILE,
  PROJECTS,
  ProjectItem,
  RESUME_ENTRIES,
  RESUME_TOOLS,
  SERVICES,
  TECH_STACK,
  splitWordsWithIndex,
  toDevanagari,
} from '../data/portfolio';
import {
  BlockPrintDivider,
  DoubleArrow,
  FlyingKite,
  JaaliLattice,
  KolamPattern,
  StepwellLines,
} from './IndianMotifs';
import { ProjectVisual, ServiceDockVisual } from './ProjectVisual';

interface WordSegment {
  text: string;
  dim?: boolean;
  em?: boolean;
}

export const WordLine: React.FC<{ segments: WordSegment[]; className?: string }> = ({
  segments,
  className = '',
}) => {
  let runningIdx = 0;
  return (
    <span className={`ln ${className}`.trim()}>
      {segments.map((seg, sIdx) => {
        const words = splitWordsWithIndex(seg.text);
        const content = words.map((w, wIdx) => {
          const delayIdx = runningIdx++;
          return (
            <React.Fragment key={`${sIdx}-${wIdx}`}>
              <span className="wm">
                <span className="wd" style={{ '--d': delayIdx } as React.CSSProperties}>
                  {w.word}
                </span>
              </span>
              {wIdx < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          );
        });

        return (
          <React.Fragment key={sIdx}>
            {seg.dim ? (
              <span className="dim2">{content}</span>
            ) : seg.em ? (
              <em>{content}</em>
            ) : (
              content
            )}
            {sIdx < segments.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </span>
  );
};

const TechBadgeIcon: React.FC<{ name: string }> = ({ name }) => {
  if (name.includes('Python')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3c-3 0-4.5 1.2-4.5 3.5V9h5v1.5H6C4 10.5 3 12 3 14.5S4 18.5 6 18.5h1.5V16c0-2 1.2-3 3.5-3h5c1.8 0 3-1.2 3-3V6.5C19 4.2 16.5 3 12 3Z" />
        <circle cx="9.8" cy="6.2" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name.includes('YOLO') || name.includes('OpenCV')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  if (name.includes('TensorFlow')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
        <path d="M12 3v18M4 7.5 12 12l8-4.5" />
      </svg>
    );
  }
  if (name.includes('SQL')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7.5" ry="3" />
        <path d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11" />
        <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
      </svg>
    );
  }
  if (name.includes('Flask')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M9 3h6M10 3v5.2L5.2 17A2.2 2.2 0 0 0 7.1 20h9.8a2.2 2.2 0 0 0 1.9-3L14 8.2V3" />
        <path d="M7.5 15h9" />
      </svg>
    );
  }
  if (name.includes('AWS')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M7 17.5h10.2a3.8 3.8 0 0 0 .5-7.55 5.5 5.5 0 0 0-10.7-1.45A4.2 4.2 0 0 0 7 17.5Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  );
};

interface TrailSnap {
  id: number;
  x: number;
  y: number;
  rot: number;
  project: ProjectItem;
}

export const StatementSection: React.FC<{
  onNavigate: (path: string) => void;
}> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const lastSpawnRef = useRef<{ x: number; y: number; time: number; idx: number }>({
    x: 0,
    y: 0,
    time: 0,
    idx: 0,
  });
  const [trails, setTrails] = useState<TrailSnap[]>([]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width - 0.5;
    const ry = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--jx', `${(rx * -22).toFixed(1)}px`);
    el.style.setProperty('--jy', `${(ry * -14).toFixed(1)}px`);

    if (window.innerWidth <= 900 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const now = performance.now();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dist = Math.hypot(x - lastSpawnRef.current.x, y - lastSpawnRef.current.y);
    if (dist > 110 && now - lastSpawnRef.current.time > 140) {
      const nextIdx = (lastSpawnRef.current.idx + 1) % PROJECTS.length;
      const id = Math.round(now * 10 + nextIdx);
      const rot = (nextIdx % 2 === 0 ? 1 : -1) * (4 + (nextIdx % 3) * 2);
      lastSpawnRef.current = { x, y, time: now, idx: nextIdx };
      setTrails((prev) => [
        ...prev.slice(-4),
        { id, x, y, rot, project: PROJECTS[nextIdx] },
      ]);
      window.setTimeout(() => {
        setTrails((prev) => prev.filter((item) => item.id !== id));
      }, 950);
    }
  };

  const targetPathForTech = (tech: string): string => {
    if (tech.includes('SQL')) return '/capabilities/data-engineering';
    if (tech.includes('ESP32')) return '/capabilities/iot-embedded';
    if (tech.includes('AWS')) return '/capabilities/cloud-web';
    return '/capabilities/computer-vision';
  };

  return (
    <section
      className="intro"
      id="intro"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
    >
      <JaaliLattice />

      <div className="trail" aria-hidden="true">
        {trails.map((item) => (
          <div
            key={item.id}
            className="trail-item"
            style={{
              transform: `translate3d(${item.x - 75}px, ${item.y - 90}px, 0) rotate(${item.rot}deg)`,
              opacity: 0.72,
              transition: 'opacity 0.9s ease, transform 0.9s ease',
            }}
          >
            <ProjectVisual
              type={item.project.visualType}
              imageUrl={item.project.imageUrl}
              imageAlt=""
              compact
            />
          </div>
        ))}
      </div>

      <div className="wrap">
        <p className="stmt rv">
          <WordLine
            segments={[
              { text: 'I design & engineer' },
              { text: 'real-time AI,', dim: false },
              { text: 'computer vision & data systems', dim: true },
              { text: 'from sensors to cloud.' },
            ]}
          />
        </p>

        <div className="plats rv" role="list" aria-label="Core technologies">
          {TECH_STACK.map((tech) => (
            <button
              key={tech.name}
              type="button"
              role="listitem"
              onClick={() => onNavigate(targetPathForTech(tech.name))}
            >
              <TechBadgeIcon name={tech.name} />
              {tech.name}
              <span>{tech.badge}</span>
            </button>
          ))}
        </div>

        <div className="cols rv">
          <div>
            <h3>AI &amp; Computer Vision</h3>
            <p>
              Real-time object detection with custom-trained YOLOv8, facial emotion CNNs in
              TensorFlow and PyTorch, and live OpenCV camera pipelines.
            </p>
          </div>
          <div>
            <h3>Data Engineering &amp; SQL</h3>
            <p>
              Structured Python ETL/ELT scripting, normalized MySQL schemas, validation workflows,
              and automated ML scoring served through Flask APIs.
            </p>
          </div>
          <div>
            <h3>IoT &amp; Copyrighted Hardware</h3>
            <p>
              Embedded ESP32 &amp; Arduino sensor networks with I2C LCD diagnostics—including a
              Government of India copyrighted electrical fault monitor.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const WorksSection: React.FC<{
  onNavigate: (path: string) => void;
}> = ({ onNavigate }) => {
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const updateStack = () => {
      if (window.innerWidth <= 1000) {
        cardRefs.current.forEach((el) => {
          if (!el) return;
          const inner = el.querySelector('.wkc-in') as HTMLElement | null;
          const dim = el.querySelector('.wkc-dim') as HTMLElement | null;
          if (inner) inner.style.transform = '';
          if (dim) dim.style.opacity = '0';
        });
        return;
      }

      const els = cardRefs.current;
      for (let i = 0; i < els.length; i++) {
        const cur = els[i];
        const next = els[i + 1];
        if (!cur) continue;
        const inner = cur.querySelector('.wkc-in') as HTMLElement | null;
        const dim = cur.querySelector('.wkc-dim') as HTMLElement | null;
        if (!inner || !dim) continue;

        if (!next) {
          inner.style.transform = '';
          dim.style.opacity = '0';
          continue;
        }

        const nextRect = next.getBoundingClientRect();
        const cardH = inner.offsetHeight || 600;
        const topAnchor = 96;
        const overlap = Math.max(0, Math.min(1, (topAnchor + cardH - nextRect.top) / cardH));
        const scale = 1 - overlap * 0.055;
        inner.style.transform = `scale(${scale.toFixed(4)})`;
        dim.style.opacity = `${(overlap * 0.34).toFixed(3)}`;
      }
    };

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateStack);
    };

    updateStack();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="works" id="works">
      <div className="wrap">
        <div className="shead">
          <h2 className="h2 rv">
            <WordLine segments={[{ text: 'Selected work' }]} />
            <sup>06</sup>
          </h2>
          <div className="r rv">
            <p>
              End-to-end AI pipelines, computer vision detectors, SQL systems, and patented-grade
              IoT hardware engineered and shipped.
            </p>
            <a
              href="/works"
              className="tl"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/works');
              }}
            >
              All 6 projects
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="works-list">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`wkc theme-${project.theme}`}
            >
              <div className="wkc-in">
                <div className="wkc-dim" aria-hidden="true" />

                <div className="wkc-tx">
                  <div>
                    <div className="wkc-top">
                      <span className="mono">
                        <b>{project.kind}</b>
                      </span>
                      <span className="mono tn">
                        {project.index}
                        <span className="ai-dv">{toDevanagari(project.index.split(' / ')[0])}</span>
                      </span>
                    </div>

                    <div className="wkc-sec">
                      <h3>{project.title}</h3>
                      <p className="wkc-desc">{project.description}</p>
                      <ul className="wkc-tags">
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="wkc-bot">
                    <div className="wkc-res">
                      <b>{project.metricValue}</b>
                      <span className="mono">{project.metricLabel}</span>
                    </div>

                    <a
                      href={`/works/${project.id}`}
                      className="btn"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/works/${project.id}`);
                      }}
                    >
                      <span>See case study</span>
                      <span className="ic">
                        <DoubleArrow />
                      </span>
                    </a>
                  </div>
                </div>

                <a
                  href={`/works/${project.id}`}
                  className="wkc-img"
                  data-cur="Case study"
                  aria-label={`Open ${project.title} case study`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/works/${project.id}`);
                  }}
                >
                  <ProjectVisual
                    type={project.visualType}
                    imageUrl={project.imageUrl}
                    imageAlt={project.imageAlt}
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ServicesSection: React.FC<{
  onNavigate: (path: string) => void;
}> = ({ onNavigate }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hlStyle, setHlStyle] = useState({ top: 0, height: 0, ready: false });
  const listRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const measureHighlight = useCallback((idx: number) => {
    const row = rowRefs.current[idx];
    if (!row) return;
    setHlStyle({
      top: row.offsetTop,
      height: row.offsetHeight,
      ready: true,
    });
  }, []);

  useLayoutEffect(() => {
    measureHighlight(activeIdx);
  }, [activeIdx, measureHighlight]);

  useEffect(() => {
    const onResize = () => measureHighlight(activeIdx);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeIdx, measureHighlight]);

  return (
    <>
      <BlockPrintDivider />
      <section className="svc" id="services">
        <div className="wrap">
          <div className="shead">
            <h2 className="h2 rv">
              <WordLine segments={[{ text: 'Capabilities' }]} />
              <sup>05</sup>
            </h2>
            <div className="r rv">
              <p>
                From neural network weights and live camera inference to normalized databases, AWS
                foundations, and microcontroller circuits.
              </p>
              <a
                href="/capabilities"
                className="tl"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/capabilities');
                }}
              >
                Explore all capabilities →
              </a>
            </div>
          </div>

          <div className="ix-wrap">
            <div className="ix" ref={listRef}>
              <div
                className="ix-hl"
                aria-hidden="true"
                style={{
                  transform: `translateY(${hlStyle.top}px)`,
                  height: `${hlStyle.height}px`,
                  opacity: hlStyle.ready ? 1 : 0,
                }}
              />
              {SERVICES.map((srv, idx) => (
                <button
                  key={srv.id}
                  type="button"
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  className={`ix-r ${activeIdx === idx ? 'act' : ''}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => onNavigate(`/capabilities/${srv.id}`)}
                >
                  <span className="k tn">
                    {srv.num}
                    <span className="ai-dv">{toDevanagari(srv.num)}</span>
                  </span>
                  <h3>{srv.title}</h3>
                  <p>{srv.description}</p>
                </button>
              ))}
            </div>

            <div className="dock" aria-live="polite">
              <ServiceDockVisual service={SERVICES[activeIdx]} />
              <span className="mono tn">
                {SERVICES[activeIdx].num} / 05 · {SERVICES[activeIdx].title}
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export const ProcessSection: React.FC = () => {
  return (
    <section className="proc" id="process">
      <div className="wrap">
        <div className="shead">
          <h2 className="h2 rv">
            <WordLine segments={[{ text: 'How I build & ship' }]} />
            <sup>04</sup>
          </h2>
          <div className="r rv">
            <p>
              Three industry internships paired with a Government of India copyrighted IoT
              innovation—grounded in clean data and dependable systems.
            </p>
          </div>
        </div>

        <div className="bento2">
          {PROCESS_CARDS.map((card, idx) => {
            const cls = `b2 b2-${idx + 1} ${
              card.variant === 'photo-1' || card.variant === 'photo-2' ? 'b2-ph' : ''
            }`;
            const bgStyle: React.CSSProperties | undefined =
              card.variant === 'photo-1'
                ? {
                    background:
                      'radial-gradient(circle at 82% 28%, #592614 0%, #1d1613 55%, #0e0e0e 100%)',
                  }
                : card.variant === 'photo-2'
                  ? {
                      background:
                        'radial-gradient(circle at 20% 78%, #4e2410 0%, #191310 52%, #0e0e0e 100%)',
                    }
                  : undefined;

            return (
              <article key={card.num} className={cls} style={bgStyle}>
                {card.variant === 'kolam' && <KolamPattern />}

                <div className="b2-m">
                  <span className="mono tn">
                    {card.num}
                    <span className="ai-dv">{toDevanagari(card.num)}</span>
                  </span>
                  <span className="mono">{card.period}</span>
                </div>

                <div style={{ position: 'relative', zIndex: 2 }}>
                  <h3>{card.title}</h3>
                  <div className="mono" style={{ marginBottom: 10 }}>
                    {card.org}
                  </div>
                  <p>{card.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const AboutSection: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  return (
    <section className="me" id="about">
      <FlyingKite />

      <div className="wrap me-in">
        <figure className="me-ph rv">
          <img
            src={PROFILE.studioPortrait}
            alt="Anuj Sanjay Wadnere portrait in dark blazer"
            referrerPolicy="no-referrer"
          />
        </figure>

        <div className="me-tx">
          <h2 className="h2 rv">
            <WordLine
              segments={[
                { text: 'Engineered in Chandwad,' },
                { text: 'building intelligent vision, data & IoT products.', dim: true },
              ]}
            />
          </h2>

          <p className="lead rv">
            I&apos;m Anuj Sanjay Wadnere—a B.E. Artificial Intelligence &amp; Data Science
            engineer at SNJB KBJ College of Engineering (Savitribai Phule Pune University). Across
            Data Engineering, AI/Software, and Android &amp; Web internships, I turn algorithms and
            sensor telemetry into practical, shippable software.
          </p>

          <div className="cv-act rv">
            <a
              href="/contact"
              className="btn acc"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
            >
              <span>Work with me</span>
              <span className="ic">
                <DoubleArrow />
              </span>
            </a>
            <a
              href="/about"
              className="tl"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
            >
              Read full résumé
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ResumeSection: React.FC = () => {
  return (
    <section className="cv" id="resume">
      <div className="wrap">
        <div className="shead">
          <h2 className="h2 rv">
            <WordLine segments={[{ text: 'Résumé' }]} />
            <sup>05</sup>
          </h2>
          <div className="r rv">
            <p>
              Three internships, an officially registered Government of India copyright, and B.E.
              training in Artificial Intelligence &amp; Data Science.
            </p>
          </div>
        </div>

        <div className="cv-in">
          <aside className="cv-card rv">
            <div>
              <span className="mono">
                <span className="live" />
                {PROFILE.availability}
              </span>
              <h3 className="cv-role">{PROFILE.fullName} · AI, Data &amp; Vision</h3>
            </div>

            <div className="cv-act">
              <a
                className="btn acc"
                href={PROFILE.primaryCvUrl}
                download="Anuj-Sanjay-Wadnere-CV.pdf"
              >
                <span>Download CV</span>
                <span className="ic">
                  <DoubleArrow />
                </span>
              </a>
              <a
                className="tl"
                href={PROFILE.primaryCvUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open PDF
              </a>
              <a
                className="tl"
                href={PROFILE.secondaryCvUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Alternate CV
              </a>
            </div>

            <p className="cv-meta mono">
              {PROFILE.location} · {PROFILE.email}
            </p>
          </aside>

          <dl className="cv-list">
            {RESUME_ENTRIES.map((item) => (
              <div key={item.title} className="rv">
                <dt className="mono">{item.term}</dt>
                <dd>
                  <b>{item.title}</b>
                  <span className="mono tn">{item.period}</span>
                  <p>{item.description}</p>
                </dd>
              </div>
            ))}

            <div className="rv">
              <dt className="mono">Toolkit</dt>
              <dd>
                <ul className="cv-tools">
                  {RESUME_TOOLS.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};

export const FaqSection: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      <BlockPrintDivider />
      <section className="faq" id="faq">
        <div className="wrap faq-in">
          <div>
            <h2 className="h2 rv">
              <WordLine segments={[{ text: 'Questions' }]} />
              <sup>06</sup>
            </h2>
            <p className="lead rv" style={{ marginTop: 18 }}>
              Clear answers about my internships, computer vision stack, SQL modeling, and
              availability.
            </p>

            <div className="faq-card rv">
              <img
                src={PROFILE.casualPortrait}
                alt="Anuj Sanjay Wadnere"
                width={76}
                height={76}
                referrerPolicy="no-referrer"
              />
              <div>
                <p>Want to discuss an AI/ML, Data, or SDE role directly?</p>
                <a
                  href="/contact"
                  className="tl"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                >
                  Ask directly →
                </a>
              </div>
            </div>
          </div>

          <div className="acc-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.question} className={`acc-i ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="acc-b"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="pm" aria-hidden="true" />
                  </button>
                  <div className="acc-p" id={`faq-panel-${idx}`}>
                    <div>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export const ClosingSection: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  return (
    <section className="closing">
      <div className="wrap">
        <div className="cl-t">
          <StepwellLines />
          <span className="mono">
            <span className="live" />
            {PROFILE.availabilityShort}
          </span>

          <h2 className="h2 rv">
            <WordLine
              segments={[
                { text: "Let's build" },
                { text: 'something', em: true },
                { text: 'sharp together.' },
              ]}
            />
          </h2>

          <div className="row">
            <a
              href="/contact"
              className="btn acc"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
            >
              <span>Write to me</span>
              <span className="ic">
                <DoubleArrow />
              </span>
            </a>
            <div className="mono">
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="cl-i text-left"
          data-cur="Hello"
          aria-label="Toggle portrait expression"
          onClick={(e) => {
            e.currentTarget.classList.toggle('grin-on');
          }}
        >
          <img
            src={PROFILE.studioPortrait}
            alt="Anuj Sanjay Wadnere studio portrait"
            referrerPolicy="no-referrer"
          />
          <img
            className="cl-grin"
            src={PROFILE.casualPortrait}
            alt="Anuj Sanjay Wadnere smiling portrait"
            referrerPolicy="no-referrer"
          />
        </button>
      </div>
    </section>
  );
};

export const Footer: React.FC<{
  onNavigate: (path: string) => void;
}> = ({ onNavigate }) => {
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const letters = PROFILE.shortName.split('');

  const handleWordMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lettersRef.current.forEach((span) => {
      if (!span) return;
      const rect = span.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const dist = Math.abs(e.clientX - cx);
      const t = Math.max(0, 1 - dist / 260);
      const weight = Math.round(520 + t * 330);
      span.style.setProperty('--w', `${weight}`);
    });
  };

  const resetWordWeight = () => {
    lettersRef.current.forEach((span) => {
      if (span) span.style.setProperty('--w', '600');
    });
  };

  const go = (e: React.MouseEvent, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="ft" id="ft">
      <div className="wrap">
        <div className="ft-grid">
          <div className="ft-mail">
            <span className="mono">Open for AI/ML, Data &amp; SDE opportunities</span>
            <a className="ft-big" href={`mailto:${PROFILE.email}`}>
              <span>{PROFILE.email}</span>
              <span className="ft-big-ar" aria-hidden="true">
                <DoubleArrow />
              </span>
            </a>

            <div className="ft-now">
              <div>
                <span className="mono">Latest Internship</span>
                <p>Data Engineering · Source Code Technology</p>
              </div>
              <div>
                <span className="mono">Location</span>
                <p>{PROFILE.location}</p>
              </div>
            </div>
          </div>

          <div className="ft-links">
            <div>
              <h4>Pages</h4>
              <ul>
                <li>
                  <a href="/" onClick={(e) => go(e, '/')}>
                    Home
                  </a>
                </li>
                <li>
                  <a href="/works" onClick={(e) => go(e, '/works')}>
                    Works
                  </a>
                </li>
                <li>
                  <a href="/capabilities" onClick={(e) => go(e, '/capabilities')}>
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="/about" onClick={(e) => go(e, '/about')}>
                    About &amp; Résumé
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => go(e, '/contact')}>
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4>Case Studies</h4>
              <ul>
                {PROJECTS.slice(0, 4).map((p) => (
                  <li key={p.id}>
                    <a href={`/works/${p.id}`} onClick={(e) => go(e, `/works/${p.id}`)}>
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4>Connect</h4>
              <ul>
                <li>
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={`mailto:${PROFILE.email}`}>Email</a>
                </li>
                <li>
                  <a href={PROFILE.primaryCvUrl} download="Anuj-Sanjay-Wadnere-CV.pdf">
                    Download CV
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className="ft-word"
          aria-hidden="true"
          onMouseMove={handleWordMove}
          onMouseLeave={resetWordWeight}
        >
          {letters.map((ch, idx) => (
            <span
              key={idx}
              ref={(el) => {
                lettersRef.current[idx] = el;
              }}
            >
              {ch}
            </span>
          ))}
        </div>

        <div className="ft-bot">
          <span>
            © 2026 {PROFILE.fullName} · {PROFILE.location}
          </span>
          <nav aria-label="Footer links">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.primaryCvUrl} target="_blank" rel="noopener noreferrer">
              Résumé PDF
            </a>
          </nav>
          <button
            type="button"
            className="ft-top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top <span>↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
