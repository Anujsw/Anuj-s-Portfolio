import React, { useEffect, useState } from 'react';
import {
  FAQ_ITEMS,
  PROCESS_CARDS,
  PROFILE,
  PROJECTS,
  PROJECT_CATEGORIES,
  ProjectCategory,
  RESUME_ENTRIES,
  RESUME_TOOLS,
  SERVICES,
  filterProjects,
  toDevanagari,
} from '../data/portfolio';
import { submitInquiry } from '../lib/api';
import { BlockPrintDivider, DoubleArrow, KolamPattern, StepwellLines } from './IndianMotifs';
import { ProjectVisual, ServiceDockVisual } from './ProjectVisual';
import { WordLine } from './Sections';

export const WorksPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const [category, setCategory] = useState<ProjectCategory>('All');
  const filtered = filterProjects(PROJECTS, category);

  return (
    <div className="sub-page">
      <div className="wrap">
        <div className="sub-hero">
          <span className="mono">
            ARCHIVE · 0{filtered.length} PROJECTS
            <span className="ai-dv">{toDevanagari(`0${filtered.length}`)}</span>
          </span>
          <h1 className="sub-title">
            <WordLine
              segments={[
                { text: 'Selected AI,' },
                { text: 'data & hardware', em: true },
                { text: 'case studies.' },
              ]}
            />
          </h1>
          <p className="sub-lead">
            Every system built from data preprocessing and model training through deployment,
            SQL optimization, or physical microcontroller testing.
          </p>

          <div
            className="flex flex-wrap items-center gap-2 mt-7"
            role="tablist"
            aria-label="Filter projects by discipline"
          >
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`h-11 px-5 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  category === cat
                    ? 'bg-[#0e0e0e] text-white'
                    : 'bg-white border border-[#0e0e0e1f] text-[#2a2927] hover:border-[#0e0e0e]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="works-archive-grid">
          {filtered.map((project) => (
            <article key={project.id} className="work-archive-card">
              <a
                href={`/works/${project.id}`}
                className="work-archive-media block"
                data-cur="Case study"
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

              <div className="work-archive-body">
                <div className="flex items-center justify-between gap-4 mono text-xs">
                  <span>
                    {project.kind} · {project.duration}
                  </span>
                  <span className="tn">
                    {project.index}
                    <span className="ai-dv">{toDevanagari(project.index.split(' / ')[0])}</span>
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#0e0e0e]">
                    {project.title}
                  </h2>
                  <p className="text-sm text-[#6e6a63] mt-1">{project.subtitle}</p>
                </div>

                <p className="text-sm text-[#2a2927] leading-relaxed">{project.description}</p>

                <div className="text-xs font-mono text-[#6e6a63]">
                  {project.tags.join(' · ')}
                </div>

                <div className="pt-3 mt-auto border-t border-[#0e0e0e14] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#ff4d1f]">{project.metricValue}</span>
                  <a
                    href={`/works/${project.id}`}
                    className="btn sm"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/works/${project.id}`);
                    }}
                  >
                    <span>Open case study</span>
                    <span className="ic">
                      <DoubleArrow />
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export const CaseStudyPage: React.FC<{
  slug: string;
  onNavigate: (path: string) => void;
}> = ({ slug, onNavigate }) => {
  const idx = PROJECTS.findIndex((p) => p.id === slug);
  const project = PROJECTS[idx >= 0 ? idx : 0];
  const nextProject = PROJECTS[(idx >= 0 ? idx + 1 : 1) % PROJECTS.length];

  return (
    <div className="sub-page">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-[#6e6a63]">
          <a
            href="/works"
            className="tl"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/works');
            }}
          >
            ← All Works
          </a>
          <span aria-hidden="true">/</span>
          <span className="mono">{project.category}</span>
        </nav>

        <div className="sub-hero">
          <div className="flex flex-wrap items-center justify-between gap-4 mono text-xs">
            <span>
              {project.kind} · {project.duration}
            </span>
            <span className="tn">
              {project.index}
              <span className="ai-dv">{toDevanagari(project.index.split(' / ')[0])}</span>
            </span>
          </div>

          <h1 className="sub-title">{project.subtitle}</h1>
          <p className="sub-lead">{project.description}</p>
        </div>

        <div className="cs-media-hero">
          <ProjectVisual
            type={project.visualType}
            imageUrl={project.imageUrl}
            imageAlt={project.imageAlt}
          />
        </div>

        <div className="cs-layout">
          <div className="space-y-8">
            <section className="bg-white rounded-[20px] p-6 md:p-8 border border-[#0e0e0e18] space-y-4">
              <span className="mono text-xs uppercase">Engineering Architecture</span>
              <h2 className="text-2xl font-semibold tracking-tight">System Pipeline</h2>
              <p className="text-sm text-[#6e6a63] font-mono">{project.architecture}</p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                {project.architectureSteps.map((step, stepIdx) => (
                  <div
                    key={step}
                    className="rounded-xl p-4 bg-[#f4f2ee] border border-[#0e0e0e12] space-y-1"
                  >
                    <div className="mono text-xs text-[#ff4d1f]">
                      0{stepIdx + 1} · {toDevanagari(`0${stepIdx + 1}`)}
                    </div>
                    <div className="text-sm font-semibold text-[#0e0e0e]">{step}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-[20px] p-6 md:p-8 border border-[#0e0e0e18] space-y-4">
              <span className="mono text-xs uppercase">Implementation Details</span>
              <h2 className="text-2xl font-semibold tracking-tight">Key Engineering Highlights</h2>
              <ul className="space-y-3 text-base text-[#2a2927] leading-relaxed list-disc pl-5">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="bg-[#0e0e0e] text-white rounded-[20px] p-6 md:p-8 space-y-3">
              <span className="mono text-xs text-white/60 uppercase">Result &amp; Impact</span>
              <h2 className="text-2xl font-semibold tracking-tight">{project.metricValue}</h2>
              <p className="text-white/80 leading-relaxed">{project.outcome}</p>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-[20px] p-6 border border-[#0e0e0e18] space-y-5">
              <div>
                <div className="mono text-xs">ROLE</div>
                <div className="text-base font-semibold mt-1">{project.role}</div>
              </div>
              <div className="border-t border-[#0e0e0e12] pt-4">
                <div className="mono text-xs">TIMELINE</div>
                <div className="text-base font-semibold mt-1">{project.duration}</div>
              </div>
              <div className="border-t border-[#0e0e0e12] pt-4">
                <div className="mono text-xs">TECHNOLOGY STACK</div>
                <div className="text-sm text-[#2a2927] mt-1.5 leading-relaxed">
                  {project.tags.join(' · ')}
                </div>
              </div>

              {project.id === 'fault-detection' && (
                <div className="border-t border-[#0e0e0e12] pt-4 space-y-1">
                  <div className="mono text-xs text-[#ff4d1f]">GOVT. OF INDIA COPYRIGHT</div>
                  <div className="text-sm font-semibold">Reg. {PROFILE.copyright.regNo}</div>
                  <div className="text-xs font-mono text-[#6e6a63]">
                    Cert. {PROFILE.copyright.certNo} · {PROFILE.copyright.date}
                  </div>
                </div>
              )}

              <div className="border-t border-[#0e0e0e12] pt-4 flex flex-col gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn justify-between w-full"
                >
                  <span>View Source on GitHub</span>
                  <span className="ic">
                    <DoubleArrow />
                  </span>
                </a>
                <a
                  href="/contact"
                  className="btn acc justify-between w-full"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                >
                  <span>Discuss this system</span>
                  <span className="ic">
                    <DoubleArrow />
                  </span>
                </a>
              </div>
            </div>

            <a
              href={`/works/${nextProject.id}`}
              className="block bg-[#ece9e3] hover:bg-[#e2ddd3] transition-colors rounded-[20px] p-6 border border-[#0e0e0e18]"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/works/${nextProject.id}`);
              }}
            >
              <div className="mono text-xs">NEXT CASE STUDY →</div>
              <div className="text-xl font-semibold tracking-tight mt-1.5">{nextProject.title}</div>
              <div className="text-xs text-[#6e6a63] mt-1">{nextProject.subtitle}</div>
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
};

export const CapabilitiesPage: React.FC<{
  initialServiceId?: string;
  onNavigate: (path: string) => void;
}> = ({ initialServiceId, onNavigate }) => {
  const initialIndex = Math.max(
    0,
    SERVICES.findIndex((s) => s.id === initialServiceId),
  );
  const [activeIdx, setActiveIdx] = useState(initialIndex);

  useEffect(() => {
    if (initialServiceId) {
      const idx = SERVICES.findIndex((s) => s.id === initialServiceId);
      if (idx >= 0) setActiveIdx(idx);
    }
  }, [initialServiceId]);

  const active = SERVICES[activeIdx];
  const related = PROJECTS.filter((p) => active.relatedProjectIds.includes(p.id));

  return (
    <div className="sub-page">
      <div className="wrap">
        <div className="sub-hero">
          <span className="mono">
            CAPABILITIES · 05 DISCIPLINES <span className="ai-dv">०५</span>
          </span>
          <h1 className="sub-title">
            <WordLine
              segments={[
                { text: 'From vision models' },
                { text: 'to SQL & IoT', em: true },
                { text: 'engineering.' },
              ]}
            />
          </h1>
          <p className="sub-lead">
            A focused technical stack spanning real-time computer vision, applied machine learning,
            structured ETL &amp; SQL modeling, embedded sensors, and cloud deployment.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Compact wrap selector on Mobile & Tablet so detail panel stays immediately visible */}
          <div
            className="lg:hidden flex flex-wrap gap-2"
            role="tablist"
            aria-label="Disciplines"
          >
            {SERVICES.map((srv, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  className={`min-h-[44px] px-4 py-2 rounded-full border text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-[#0e0e0e] text-white border-[#0e0e0e]'
                      : 'bg-white text-[#2a2927] border-[#0e0e0e1f] hover:border-[#0e0e0e]'
                  }`}
                >
                  {srv.num} · {srv.title}
                </button>
              );
            })}
          </div>

          {/* Rich sidebar selector on Desktop */}
          <div className="hidden lg:block lg:col-span-5 space-y-2" role="tablist" aria-label="Disciplines">
            {SERVICES.map((srv, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                    selected
                      ? 'bg-[#0e0e0e] text-white border-[#0e0e0e]'
                      : 'bg-white text-[#0e0e0e] border-[#0e0e0e18] hover:border-[#0e0e0e]'
                  }`}
                >
                  <div>
                    <div className={`mono text-xs ${selected ? 'text-white/65' : ''}`}>
                      {srv.num} · {toDevanagari(srv.num)}
                    </div>
                    <div className="text-xl font-semibold tracking-tight mt-1">{srv.title}</div>
                  </div>
                  <span aria-hidden="true" className="text-lg">
                    →
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-[20px] border border-[#0e0e0e18] overflow-hidden">
              <div className="h-56 sm:h-72 lg:h-80 w-full">
                <ServiceDockVisual service={active} />
              </div>

              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <span className="mono text-xs">
                    {active.num} / 05 · {active.title}
                  </span>
                  <h2 className="text-3xl font-semibold tracking-tight mt-1">{active.title}</h2>
                  <p className="text-[#2a2927] leading-relaxed mt-3">{active.longDescription}</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-[#0e0e0e14]">
                  <div>
                    <div className="mono text-xs mb-2">WHAT I DELIVER</div>
                    <ul className="space-y-2 text-sm text-[#2a2927] list-disc pl-4">
                      {active.deliverables.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="mono text-xs mb-2">CORE TOOLS</div>
                    <p className="text-sm text-[#2a2927] leading-relaxed">
                      {active.tools.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="mono text-xs">RELATED CASE STUDIES</div>
              <div className="grid sm:grid-cols-2 gap-4">
                {related.map((proj) => (
                  <a
                    key={proj.id}
                    href={`/works/${proj.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/works/${proj.id}`);
                    }}
                    className="work-archive-card"
                  >
                    <div className="work-archive-media">
                      <ProjectVisual
                        type={proj.visualType}
                        imageUrl={proj.imageUrl}
                        imageAlt={proj.imageAlt}
                        compact
                      />
                    </div>
                    <div className="px-2 pb-2">
                      <div className="mono text-xs">{proj.category}</div>
                      <div className="text-lg font-semibold mt-1">{proj.title}</div>
                      <div className="text-xs text-[#6e6a63] mt-0.5">{proj.subtitle}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AboutPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const [selectedCv, setSelectedCv] = useState<'primary' | 'secondary'>('primary');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const activeCvUrl = selectedCv === 'primary' ? PROFILE.primaryCvUrl : PROFILE.secondaryCvUrl;

  return (
    <div className="sub-page">
      <div className="wrap">
        <div className="sub-hero">
          <span className="mono">ABOUT &amp; RÉSUMÉ · {PROFILE.location}</span>
          <h1 className="sub-title">
            <WordLine
              segments={[
                { text: 'Anuj Sanjay Wadnere,' },
                { text: 'AI & Data Science', em: true },
                { text: 'engineer.' },
              ]}
            />
          </h1>
          <p className="sub-lead">
            Building practical machine learning pipelines, real-time YOLOv8 computer vision
            applications, normalized MySQL data systems, and Government of India copyrighted IoT
            hardware.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-6 lg:gap-8 items-start mb-14 lg:mb-16">
          <div className="md:col-span-5 space-y-4">
            <div className="rounded-[20px] overflow-hidden border border-[#0e0e0e18] bg-[#ece9e3] aspect-[4/4.2] md:aspect-[4/5] max-w-[380px] md:max-w-none">
              <img
                src={PROFILE.studioPortrait}
                alt="Anuj Sanjay Wadnere studio portrait"
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="bg-white rounded-[20px] p-5 border border-[#0e0e0e18] flex items-center gap-4">
              <img
                src={PROFILE.animeAvatar}
                alt="Anuj illustrated avatar"
                className="w-16 h-16 rounded-full object-cover shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="text-sm font-semibold">{PROFILE.fullName}</div>
                <div className="text-xs text-[#6e6a63] mt-0.5">
                  B.E. AI &amp; Data Science · SPPU Pune
                </div>
                <div className="text-xs font-mono text-[#ff4d1f] mt-1">
                  {PROFILE.availability}
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-6">
            <div className="bg-white rounded-[20px] p-5 sm:p-6 md:p-8 border border-[#0e0e0e18] space-y-4">
              <span className="mono text-xs">INTERACTIVE RÉSUMÉ VIEWER</span>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCv('primary')}
                    className={`min-h-[44px] px-4 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selectedCv === 'primary'
                        ? 'bg-[#0e0e0e] text-white'
                        : 'bg-[#ece9e3] text-[#2a2927]'
                    }`}
                  >
                    Latest CV (2026)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCv('secondary')}
                    className={`min-h-[44px] px-4 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selectedCv === 'secondary'
                        ? 'bg-[#0e0e0e] text-white'
                        : 'bg-[#ece9e3] text-[#2a2927]'
                    }`}
                  >
                    Final CV (Full)
                  </button>
                </div>

                <a
                  href={activeCvUrl}
                  download={`Anuj-Wadnere-${selectedCv}-CV.pdf`}
                  className="btn acc sm"
                >
                  <span>Download PDF</span>
                  <span className="ic">
                    <DoubleArrow />
                  </span>
                </a>
              </div>

              <div className="rounded-xl border border-[#0e0e0e14] bg-[#f4f2ee] p-5 md:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#0e0e0e12]">
                  <div>
                    <div className="text-base font-semibold text-[#0e0e0e]">
                      {selectedCv === 'primary'
                        ? 'Anuj Wadnere — Latest CV (Data Eng. & AI/ML)'
                        : 'Anuj Wadnere — Final CV (Full Systems & IoT)'}
                    </div>
                    <div className="text-xs text-[#6e6a63] mt-0.5">
                      PDF Document · Verified Academic &amp; Internship Record
                    </div>
                  </div>
                  <a
                    href={activeCvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tl text-sm"
                  >
                    Open PDF in new tab ↗
                  </a>
                </div>

                {selectedCv === 'primary' ? (
                  <ul className="space-y-2 text-sm text-[#2a2927] list-disc pl-5">
                    <li>
                      <b>Data Engineering Intern</b> at Source Code Technology Pvt. Ltd. (Apr 2026 – Sep 2026)
                    </li>
                    <li>
                      <b>AI / Software Intern</b> at SACHI TECH (Jan 2026 – Feb 2026) — AI Resume Screening Flask app
                    </li>
                    <li>
                      <b>Computer Vision &amp; ML Projects</b>: YOLOv8 Face Mask Detection, CNN Emotion Detection, SQL Bus Route Finder
                    </li>
                    <li>
                      <b>Government of India Copyright</b> Reg. 7080/2025-CO/L (Cert. LD-20250164883)
                    </li>
                  </ul>
                ) : (
                  <ul className="space-y-2 text-sm text-[#2a2927] list-disc pl-5">
                    <li>
                      Includes <b>Android &amp; Web Developer Intern</b> at Google Developers via AICTE (Jul 2024 – Sep 2024)
                    </li>
                    <li>
                      <b>Hardware &amp; IoT Leadership</b>: Intelligent Fault Detection System (ESP32, ZMPT101B, DHT11) &amp; Smart Home Automation (Arduino Uno, HC-05)
                    </li>
                    <li>
                      <b>Core Stack</b>: Python, C++, TensorFlow, Keras, PyTorch, OpenCV, YOLOv8, MySQL, AWS (EC2, S3, IAM)
                    </li>
                    <li>
                      <b>B.E. Artificial Intelligence &amp; Data Science</b> — SNJB KBJ College of Engineering, SPPU Pune
                    </li>
                  </ul>
                )}
              </div>
            </div>

            <dl className="cv-list">
              {RESUME_ENTRIES.map((item) => (
                <div key={item.title}>
                  <dt className="mono">{item.term}</dt>
                  <dd>
                    <b>{item.title}</b>
                    <span className="mono tn">{item.period}</span>
                    <p>{item.description}</p>
                  </dd>
                </div>
              ))}
              <div>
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

        <BlockPrintDivider />

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {PROCESS_CARDS.map((card, i) => (
            <article
              key={card.num}
              className={`b2 min-h-[240px] md:min-h-[280px] ${
                card.variant === 'kolam'
                  ? 'bg-white border border-[#0e0e0e1c]'
                  : 'bg-[#0e0e0e] text-white'
              }`}
              style={{ gridColumn: 'auto' }}
            >
              {card.variant === 'kolam' && <KolamPattern />}
              <div className="b2-m">
                <span className={`mono tn ${card.variant === 'kolam' ? '' : 'text-white/70'}`}>
                  0{i + 1} <span className="ai-dv">{toDevanagari(`0${i + 1}`)}</span>
                </span>
                <span className={`mono ${card.variant === 'kolam' ? '' : 'text-white/70'}`}>
                  {card.period}
                </span>
              </div>
              <div style={{ position: 'relative', zIndex: 2 }}>
                <h3 className="text-3xl font-semibold tracking-tight">{card.title}</h3>
                <div className={`mono text-xs mt-1 mb-3 ${card.variant === 'kolam' ? '' : 'text-white/65'}`}>
                  {card.org}
                </div>
                <p className={card.variant === 'kolam' ? 'text-[#2a2927]' : 'text-white/80'}>
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="faq-in">
          <div>
            <h2 className="h2">
              Questions<sup>06</sup>
            </h2>
            <p className="lead mt-4">Quick answers before you reach out.</p>
            <div className="mt-6">
              <a
                href="/contact"
                className="btn acc"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
              >
                <span>Go to Contact Page</span>
                <span className="ic">
                  <DoubleArrow />
                </span>
              </a>
            </div>
          </div>

          <div className="acc-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className={`acc-i ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="acc-b"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="pm" aria-hidden="true" />
                  </button>
                  <div className="acc-p">
                    <div>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('AI / ML & Computer Vision Role');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error' | 'sent'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [inquiryId, setInquiryId] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || !message.trim()) {
      setStatus('error');
      setErrorMsg('Please enter your name, a valid email address, and a brief message.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');
    setInquiryId('');

    try {
      const result = await submitInquiry({
        name: name.trim(),
        email: email.trim(),
        topic,
        message: message.trim(),
      });
      setInquiryId(result.id ?? '');
      setStatus('sent');
    } catch (error) {
      setStatus('error');
      setErrorMsg(
        error instanceof Error
          ? `${error.message} You can also email ${PROFILE.email} directly.`
          : `Could not submit your message right now. Please email ${PROFILE.email} directly.`,
      );
    }
  };

  return (
    <div className="sub-page">
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-5 cl-t min-h-[340px] lg:min-h-[520px]">
            <StepwellLines />
            <span className="mono">
              <span className="live" />
              {PROFILE.availabilityShort}
            </span>

            <div>
              <h1 className="h2">
                Let&apos;s build <em>something</em> sharp together.
              </h1>
              <p className="text-white/75 mt-5 leading-relaxed max-w-md">
                Available for AI/ML, Computer Vision, Data Engineering, and Software Development
                roles or collaborative engineering projects.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
                <div className="min-w-0">
                  <div className="mono text-xs text-white/60">DIRECT EMAIL</div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-base font-semibold break-all"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="min-h-[44px] px-4 rounded-full bg-white text-[#0e0e0e] text-xs font-mono hover:bg-[#ff4d1f] hover:text-white transition-colors shrink-0"
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/15">
                <div>
                  <div className="mono text-xs text-white/60">LOCATION</div>
                  <div className="text-base font-semibold">{PROFILE.location}</div>
                </div>
                <div className="flex gap-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center px-4 rounded-full border border-white/25 text-xs font-mono hover:bg-white hover:text-[#0e0e0e] transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center px-4 rounded-full border border-white/25 text-xs font-mono hover:bg-white hover:text-[#0e0e0e] transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-[20px] p-6 md:p-10 border border-[#0e0e0e18] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 pb-6 border-b border-[#0e0e0e14]">
                <img
                  src={PROFILE.animeAvatar}
                  alt=""
                  className="w-14 h-14 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">Send a message</h2>
                  <p className="text-sm text-[#6e6a63]">
                    Direct response to {PROFILE.email} · {PROFILE.location}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 mt-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="page-contact-name" className="block mono text-xs mb-2">
                      YOUR NAME
                    </label>
                    <input
                      id="page-contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter or Engineering Lead"
                      className="w-full h-12 px-4 rounded-xl bg-[#f4f2ee] border border-[#0e0e0e18] text-sm focus:outline-none focus:border-[#ff4d1f]"
                    />
                  </div>

                  <div>
                    <label htmlFor="page-contact-email" className="block mono text-xs mb-2">
                      YOUR EMAIL
                    </label>
                    <input
                      id="page-contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full h-12 px-4 rounded-xl bg-[#f4f2ee] border border-[#0e0e0e18] text-sm focus:outline-none focus:border-[#ff4d1f]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="page-contact-topic" className="block mono text-xs mb-2">
                    OPPORTUNITY TYPE
                  </label>
                  <select
                    id="page-contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-12 px-4 rounded-xl bg-[#f4f2ee] border border-[#0e0e0e18] text-sm focus:outline-none focus:border-[#ff4d1f]"
                  >
                    <option>AI / ML &amp; Computer Vision Role</option>
                    <option>Data Engineering / SQL Role</option>
                    <option>Software &amp; Flask Backend Role</option>
                    <option>IoT / Embedded Collaboration</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="page-contact-message" className="block mono text-xs mb-2">
                    MESSAGE
                  </label>
                  <textarea
                    id="page-contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about the role, team, or engineering project..."
                    className="w-full p-4 rounded-xl bg-[#f4f2ee] border border-[#0e0e0e18] text-sm focus:outline-none focus:border-[#ff4d1f] resize-none"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-sm font-medium text-[#dc2626]" role="alert">
                    {errorMsg}
                  </p>
                )}
                {status === 'sent' && (
                  <div className="text-sm font-medium text-[#15803d]" role="status">
                    <p>Message received and saved on the server. Thank you for reaching out!</p>
                    {inquiryId && (
                      <p className="mt-1 mono text-xs text-[#15803d]/80">REFERENCE · {inquiryId}</p>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <a
                    href={PROFILE.primaryCvUrl}
                    download="Anuj-Sanjay-Wadnere-CV.pdf"
                    className="tl"
                  >
                    Download Latest CV (PDF)
                  </a>
                  <button
                    type="submit"
                    className="btn acc disabled:opacity-60"
                    disabled={status === 'submitting'}
                  >
                    <span>{status === 'submitting' ? 'Sending...' : 'Send message'}</span>
                    <span className="ic">
                      <DoubleArrow />
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
