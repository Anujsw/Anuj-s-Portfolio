import React, { useEffect, useRef, useState } from 'react';

function starPath(cx: number, cy: number, outerR: number, innerR: number, points = 8): string {
  let d = '';
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = +(cx + Math.cos(angle) * r).toFixed(2);
    const y = +(cy + Math.sin(angle) * r).toFixed(2);
    d += `${i === 0 ? 'M' : 'L'}${x} ${y}`;
  }
  return `${d}Z`;
}

export const BlockPrintDivider: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(38);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) {
        const vbW = Math.round(w);
        setCount(Math.max(10, Math.floor(vbW / 34)));
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const step = 34;
  const vbWidth = count * step;

  return (
    <div ref={wrapRef} className={`ai-band ${visible ? 'on' : ''}`} aria-hidden="true">
      <div className="wrap">
        <svg className="ai-print" viewBox={`0 0 ${vbWidth} 34`} preserveAspectRatio="none">
          <g className="ai-ln" style={{ opacity: visible ? 1 : 0, transition: 'opacity 1s ease' }}>
            <path d={`M0 .8H${vbWidth}M0 33.2H${vbWidth}`} stroke="#9a2b12" strokeWidth="1.6" />
            <path
              d={`M2 4H${vbWidth}M2 30H${vbWidth}`}
              stroke="#ff4d1f"
              strokeWidth="1.9"
              strokeDasharray="0 4.6"
              strokeLinecap="round"
            />
          </g>
          <g>
            {Array.from({ length: count }).map((_, i) => {
              const cx = +(i * step + step / 2).toFixed(2);
              const gx = +(i * step).toFixed(2);
              return (
                <g
                  key={i}
                  className="ai-st"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'none' : 'scale(1.25)',
                    transition: `opacity 0.4s ease ${Math.min(i * 15, 400)}ms, transform 0.45s cubic-bezier(.2,.9,.25,1) ${Math.min(i * 15, 400)}ms`,
                  }}
                >
                  <path d={starPath(cx, 17, 11.2, 7.4)} fill="#ff4d1f" />
                  <circle cx={cx} cy={17} r={4.1} fill="#f4f2ee" />
                  <circle cx={+(cx + 0.4).toFixed(2)} cy={17.3} r={1.8} fill="#9a2b12" />
                  {i > 0 && (
                    <path
                      d={`M${gx} 11.2L${+(gx + 3.3).toFixed(2)} 17L${gx} 22.8L${+(gx - 3.3).toFixed(2)} 17Z`}
                      fill="#9a2b12"
                    />
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </div>
  );
};

export const JaaliLattice: React.FC = () => {
  const diamond = (x: number, y: number, r: number) =>
    `M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`;

  return (
    <svg className="ai-jaali" aria-hidden="true" focusable="false" viewBox="0 0 384 320" preserveAspectRatio="none">
      <defs>
        <pattern id="ai-jp" width="64" height="64" patternUnits="userSpaceOnUse">
          <path
            fillRule="evenodd"
            fill="#6b3511"
            d={`M0 0H64V64H0Z${starPath(32, 32, 26, 19.5)}${diamond(0, 0, 14)}${diamond(64, 0, 14)}${diamond(0, 64, 14)}${diamond(64, 64, 14)}`}
          />
        </pattern>
        <radialGradient id="ai-jg" cx=".5" cy=".5" r=".6">
          <stop offset="0" stopColor="#ffd59a" />
          <stop offset="1" stopColor="#ffd59a" stopOpacity=".35" />
        </radialGradient>
      </defs>
      <rect width="384" height="320" fill="url(#ai-jg)" opacity=".3" />
      <rect width="384" height="320" fill="url(#ai-jp)" opacity=".11" />
    </svg>
  );
};

export const KolamPattern: React.FC = () => {
  const dots: { cx: number; cy: number; key: string }[] = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 7; col++) {
      dots.push({
        cx: 16 + (col + 0.5) * 24,
        cy: 16 + (row + 0.5) * 24,
        key: `${row}-${col}`,
      });
    }
  }

  return (
    <svg className="ai-kolam" aria-hidden="true" focusable="false" viewBox="0 0 200 152">
      <g fill="#1d0902" opacity=".52">
        {dots.map((d) => (
          <circle key={d.key} cx={d.cx} cy={d.cy} r={2.5} />
        ))}
      </g>
      <path
        d="M28 16 C52 16 64 28 76 40 C88 52 100 64 112 52 C124 40 136 16 160 16 C184 16 184 40 172 52 C160 64 148 76 160 88 C172 100 184 124 160 136 C136 148 124 124 112 112 C100 100 88 100 76 112 C64 124 52 148 28 136 C16 124 16 100 28 88 C40 76 40 64 28 52 C16 40 16 16 28 16 Z"
        fill="none"
        stroke="#ff4d1f"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
};

export const FlyingKite: React.FC = () => {
  const [sway, setSway] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setSway((now - start) / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const dx = Math.sin(sway * 0.6) * 10;
  const dy = Math.sin(sway * 0.85 + 1) * 7;
  const rot = Math.sin(sway * 0.7) * 6;
  const tailRot = Math.sin(sway * 3.2) * 12;

  const kx = 1320 + dx;
  const ky = 72 + dy;

  return (
    <svg className="ai-kite hidden md:block" aria-hidden="true" focusable="false" viewBox="0 0 1440 800" preserveAspectRatio="xMaxYMin slice">
      <path
        fill="none"
        stroke="#c2410c"
        strokeWidth="1"
        opacity=".5"
        d={`M${kx.toFixed(1)} ${(ky + 8).toFixed(1)} Q${((kx + 1444) / 2).toFixed(1)} ${(ky + 160).toFixed(1)} 1444 295`}
      />
      <g transform={`translate(${kx.toFixed(1)} ${ky.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(1.02)`}>
        <g transform={`rotate(${tailRot.toFixed(1)} 0 31)`}>
          <path d="M0 31 L-7 45 L0 42 L7 45Z" fill="#f5b01e" />
        </g>
        <path d="M0-30 L27 0 L0 32 L-27 0Z" fill="#f4730f" />
        <path d="M0-30 L0 32 L-27 0Z" fill="#ff4d1f" />
        <circle cy="1" r="8.5" fill="#fdd04b" />
        <circle cy="1" r="3" fill="#ff4d1f" />
        <path d="M0-30V32" stroke="#6b260c" strokeWidth=".9" />
        <path d="M-27 0Q0-17 27 0" fill="none" stroke="#6b260c" strokeWidth=".9" />
      </g>
    </svg>
  );
};

export const StepwellLines: React.FC = () => {
  const paths: { d: string; accent: boolean }[] = [];
  for (let y = 0, u = -161; u < 340; y++, u += 21) {
    let p = `M0 ${u}`;
    let f = 0;
    let g = u;
    while (f < 259) {
      f += 10;
      p += `H${f}`;
      g += 7;
      p += `V${g}`;
    }
    while (f < 519) {
      g -= 7;
      p += `V${g}`;
      f += 10;
      p += `H${f}`;
    }
    paths.push({ d: p, accent: y % 4 === 3 });
  }

  return (
    <svg className="ai-well" aria-hidden="true" focusable="false" viewBox="0 0 520 340" preserveAspectRatio="xMaxYMax slice">
      <g fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {paths.map((item, idx) => (
          <path
            key={idx}
            d={item.d}
            pathLength="1"
            className={`ai-wl ${item.accent ? 'ai-wa' : ''}`}
          />
        ))}
      </g>
    </svg>
  );
};

export const ArrowIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
  </svg>
);

export const DoubleArrow: React.FC = () => (
  <>
    <ArrowIcon />
    <ArrowIcon />
  </>
);
