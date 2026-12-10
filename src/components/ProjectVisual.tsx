import React, { useState } from 'react';
import { PROJECTS, ProjectItem, ServiceItem } from '../data/portfolio';

const HardwareSmartHomeVisual: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div
    className="w-full h-full flex flex-col justify-between p-5 md:p-8 text-[#f4f2ee] relative overflow-hidden"
    style={{
      background:
        'radial-gradient(circle at 72% 24%, #492812 0%, #1d1713 54%, #100e0d 100%)',
    }}
  >
    <div className="flex items-center justify-between text-xs font-mono text-[#f4f2ee]/75 relative z-10">
      <span>ARDUINO UNO · HC-05 BLUETOOTH</span>
      <span>SMART HOME HARDWARE</span>
    </div>

    <div className="my-auto relative z-10 flex items-center justify-center py-2">
      <svg
        viewBox="0 0 420 220"
        className="w-full max-w-[380px] h-auto drop-shadow-2xl"
        aria-hidden="true"
      >
        {/* Solder workbench mat grid */}
        <rect x="10" y="10" width="400" height="200" rx="14" fill="#181615" stroke="#ffffff1a" />
        <path
          d="M10 60 H410 M10 110 H410 M10 160 H410 M110 10 V210 M210 10 V210 M310 10 V210"
          stroke="#ffffff0c"
          strokeWidth="1"
        />

        {/* Arduino Uno PCB */}
        <rect x="34" y="42" width="142" height="122" rx="8" fill="#0d5b66" stroke="#38bdf844" strokeWidth="1.5" />
        <rect x="38" y="60" width="22" height="28" rx="3" fill="#9ca3af" />
        <rect x="38" y="114" width="20" height="26" rx="3" fill="#27272a" />
        <rect x="78" y="84" width="64" height="36" rx="3" fill="#18181b" stroke="#52525b" />
        <circle cx="156" cy="58" r="4" fill="#22c55e" />
        <text x="84" y="106" fill="#e5e7eb" fontSize="8" fontFamily="monospace">
          ATMEGA328P
        </text>
        <text x="72" y="148" fill="#bae6fd" fontSize="8.5" fontFamily="monospace">
          ARDUINO UNO
        </text>

        {/* Jumper wires */}
        <path d="M176 72 C202 72, 206 60, 232 60" stroke="#f4730f" strokeWidth="2.5" fill="none" />
        <path d="M176 84 C204 84, 204 72, 232 72" stroke="#eab308" strokeWidth="2.5" fill="none" />
        <path d="M176 116 C206 116, 206 138, 236 138" stroke="#38bdf8" strokeWidth="2.5" fill="none" />
        <path d="M176 128 C206 128, 206 150, 236 150" stroke="#22c55e" strokeWidth="2.5" fill="none" />

        {/* HC-05 Bluetooth Module */}
        <rect x="232" y="38" width="146" height="58" rx="7" fill="#1e3a8a" stroke="#60a5fa55" strokeWidth="1.5" />
        <rect x="314" y="48" width="52" height="38" rx="4" fill="#172554" />
        <path d="M324 76 V56 H334 V70 H344 V56 H356" stroke="#facc15" strokeWidth="2" fill="none" />
        <circle cx="250" cy="54" r="3.5" fill="#ff4d1f" />
        <text x="246" y="82" fill="#dbeafe" fontSize="9" fontFamily="monospace">
          HC-05 BT LINK
        </text>

        {/* Dual Relay Switch Bank */}
        <rect x="236" y="112" width="142" height="72" rx="7" fill="#27272a" stroke="#ffffff24" />
        <rect x="250" y="124" width="48" height="36" rx="4" fill="#0284c7" stroke="#7dd3fc44" />
        <rect x="314" y="124" width="48" height="36" rx="4" fill="#0284c7" stroke="#7dd3fc44" />
        <circle cx="274" cy="172" r="3.5" fill="#22c55e" />
        <circle cx="338" cy="172" r="3.5" fill="#f4730f" />
        <text x="258" y="145" fill="#fff" fontSize="8" fontFamily="monospace">
          RELAY 1
        </text>
        <text x="322" y="145" fill="#fff" fontSize="8" fontFamily="monospace">
          RELAY 2
        </text>
      </svg>
    </div>

    {!compact && (
      <div className="flex items-center justify-between text-[11px] font-mono text-[#f4f2ee]/70 relative z-10">
        <span>C / C++ Firmware · Transistors</span>
        <span>Team Leader</span>
      </div>
    )}
  </div>
);

export const ProjectVisual: React.FC<{
  type: ProjectItem['visualType'];
  imageUrl?: string;
  imageAlt?: string;
  compact?: boolean;
}> = ({ type, imageUrl, imageAlt, compact = false }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const project = PROJECTS.find((p) => p.visualType === type);
  const resolvedUrl = imageUrl ?? project?.imageUrl;
  const resolvedAlt = imageAlt ?? project?.imageAlt ?? `${project?.title ?? 'Project'} preview`;

  if (resolvedUrl && !imgFailed) {
    return (
      <div className="w-full h-full relative overflow-hidden bg-[#161412]">
        <img
          src={resolvedUrl}
          alt={resolvedAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
        />
        {!compact && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent"
          />
        )}
      </div>
    );
  }

  if (type === 'home') {
    return <HardwareSmartHomeVisual compact={compact} />;
  }

  return (
    <div
      className="w-full h-full flex flex-col justify-between p-6 text-white"
      style={{
        background: 'linear-gradient(135deg, #272420 0%, #121110 100%)',
      }}
    >
      <div className="text-xs font-mono opacity-75 uppercase">{project?.category ?? 'Engineering'}</div>
      <div className="text-2xl font-semibold tracking-tight">{project?.title}</div>
      <div className="text-xs font-mono text-white/60">{project?.tags.slice(0, 3).join(' · ')}</div>
    </div>
  );
};

export const ServiceDockVisual: React.FC<{ service: ServiceItem }> = ({ service }) => {
  const projectId = service.relatedProjectIds[0];
  const project = PROJECTS.find((p) => p.id === projectId) ?? PROJECTS[0];

  return (
    <div className="w-full h-full relative">
      <ProjectVisual
        type={project.visualType}
        imageUrl={project.imageUrl}
        imageAlt={project.imageAlt}
        compact
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
      <div className="absolute bottom-14 left-3 right-3 flex flex-wrap gap-1.5 pointer-events-none z-10">
        {service.tools.slice(0, 3).map((tool) => (
          <span
            key={tool}
            className="text-[11px] font-mono bg-white/95 text-[#0e0e0e] px-2.5 py-1 rounded-full shadow-sm"
          >
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
};
