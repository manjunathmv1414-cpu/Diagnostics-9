import React, { useState } from 'react';
import { BODY_HOTSPOTS, BodyHotspot } from '../data/diagnosticsData';

export const KlaraLogo: React.FC<{ variant?: 'dark' | 'light' }> = ({ variant = 'dark' }) => {
  const strokeColor = variant === 'dark' ? '#000000' : '#FFFFFF';
  const accentFill = variant === 'dark' ? '#202E07' : '#D6F1A7';
  const innerStroke = variant === 'dark' ? '#D6F1A7' : '#202E07';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1" y="1" width="26" height="26" rx="4" stroke={strokeColor} strokeWidth="1.5" />
        <circle cx="14" cy="14" r="7.5" fill={accentFill} />
        <path d="M14 9.5V18.5M9.5 14H18.5" stroke={innerStroke} strokeWidth="1.75" strokeLinecap="round" />
      </svg>
      <span
        className={`font-display text-[17px] font-semibold tracking-tight ${
          variant === 'dark' ? 'text-black' : 'text-white'
        }`}
      >
        Klara Diagnostics
      </span>
    </span>
  );
};

interface EcgProps {
  className?: string;
  strokeColor?: string;
  gridColor?: string;
  showGrid?: boolean;
  leadVariant?: 'lead-ii' | 'lead-v2' | 'lead-v5' | 'exercise';
  height?: number;
}

const ECG_PATHS: Record<NonNullable<EcgProps['leadVariant']>, string> = {
  'lead-ii':
    'M 0 65 L 48 65 Q 58 55 68 65 L 82 65 L 90 73 L 101 16 L 111 86 L 120 65 L 140 65 Q 156 46 174 65 L 240 65 Q 250 55 260 65 L 274 65 L 282 73 L 293 16 L 303 86 L 312 65 L 332 65 Q 348 46 366 65 L 432 65 Q 442 55 452 65 L 466 65 L 474 73 L 485 16 L 495 86 L 504 65 L 524 65 Q 540 46 558 65 L 624 65 Q 634 55 644 65 L 658 65 L 666 73 L 677 16 L 687 86 L 696 65 L 716 65 Q 732 46 750 65 L 800 65',
  'lead-v2':
    'M 0 65 L 52 65 Q 60 58 68 65 L 84 65 L 92 42 L 104 98 L 115 62 L 138 62 Q 156 38 176 65 L 244 65 Q 252 58 260 65 L 276 65 L 284 42 L 296 98 L 307 62 L 330 62 Q 348 38 368 65 L 436 65 Q 444 58 452 65 L 468 65 L 476 42 L 488 98 L 499 62 L 522 62 Q 540 38 560 65 L 628 65 Q 636 58 644 65 L 660 65 L 668 42 L 680 98 L 691 62 L 714 62 Q 732 38 752 65 L 800 65',
  'lead-v5':
    'M 0 68 L 46 68 Q 56 59 66 68 L 80 68 L 87 74 L 98 12 L 107 79 L 118 68 L 138 68 Q 155 48 174 68 L 238 68 Q 248 59 258 68 L 272 68 L 279 74 L 290 12 L 299 79 L 310 68 L 330 68 Q 347 48 366 68 L 430 68 Q 440 59 450 68 L 464 68 L 471 74 L 482 12 L 491 79 L 502 68 L 522 68 Q 539 48 558 68 L 622 68 Q 632 59 642 68 L 656 68 L 663 74 L 674 12 L 683 79 L 694 68 L 714 68 Q 731 48 750 68 L 800 68',
  exercise:
    'M 0 65 L 26 65 Q 33 56 40 65 L 48 65 L 54 73 L 62 18 L 70 86 L 77 65 L 88 65 Q 100 48 112 65 L 146 65 Q 153 56 160 65 L 168 65 L 174 73 L 182 18 L 190 86 L 197 65 L 208 65 Q 220 48 232 65 L 266 65 Q 273 56 280 65 L 288 65 L 294 73 L 302 18 L 310 86 L 317 65 L 328 65 Q 340 48 352 65 L 386 65 Q 393 56 400 65 L 408 65 L 414 73 L 422 18 L 430 86 L 437 65 L 448 65 Q 460 48 472 65 L 506 65 Q 513 56 520 65 L 528 65 L 534 73 L 542 18 L 550 86 L 557 65 L 568 65 Q 580 48 592 65 L 626 65 Q 633 56 640 65 L 648 65 L 654 73 L 662 18 L 670 86 L 677 65 L 688 65 Q 700 48 712 65 L 746 65 Q 753 56 760 65 L 768 65 L 774 73 L 782 18 L 790 86 L 800 65',
};

export const AnimatedEcgWaveform: React.FC<EcgProps> = ({
  className = '',
  strokeColor = '#D6F1A7',
  gridColor = 'rgba(214,241,167,0.14)',
  showGrid = true,
  leadVariant = 'lead-ii',
  height = 120,
}) => {
  const path = ECG_PATHS[leadVariant];
  return (
    <svg
      viewBox="0 0 800 120"
      style={{ height }}
      className={`w-full overflow-visible ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustrative electrocardiogram waveform graphic"
    >
      {showGrid && (
        <g stroke={gridColor} strokeWidth="0.75">
          {[20, 40, 60, 80, 100].map((y) => (
            <line key={`h-${y}`} x1="0" y1={y} x2="800" y2={y} />
          ))}
          {[0, 80, 160, 240, 320, 400, 480, 560, 640, 720, 800].map((x) => (
            <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="120" />
          ))}
        </g>
      )}
      <path d={path} stroke={strokeColor} strokeOpacity="0.22" strokeWidth="1.5" />
      <path
        d={path}
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-ecg-trace"
      />
    </svg>
  );
};

export const ScanningRingsGraphic: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 360 360"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="180" cy="180" r="168" stroke="#D6F1A7" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 6" className="animate-scan-slow" />
    <circle cx="180" cy="180" r="134" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
    <circle cx="180" cy="180" r="102" stroke="#D6F1A7" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="24 14 4 10" className="animate-scan-reverse" />
    <circle cx="180" cy="180" r="66" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
    <circle cx="180" cy="180" r="24" stroke="#D6F1A7" strokeWidth="1.5" className="animate-breathe" />
    <line x1="180" y1="6" x2="180" y2="38" stroke="#D6F1A7" strokeWidth="1.2" />
    <line x1="180" y1="322" x2="180" y2="354" stroke="#D6F1A7" strokeWidth="1.2" />
    <line x1="6" y1="180" x2="38" y2="180" stroke="#D6F1A7" strokeWidth="1.2" />
    <line x1="322" y1="180" x2="354" y2="180" stroke="#D6F1A7" strokeWidth="1.2" />
    {/* Minimal cellular cross-section nodes */}
    <circle cx="180" cy="180" r="5" fill="#D6F1A7" />
    <circle cx="248" cy="128" r="4" fill="#D6F1A7" fillOpacity="0.8" />
    <circle cx="122" cy="238" r="3.5" fill="#FFFFFF" fillOpacity="0.7" />
    <line x1="180" y1="180" x2="248" y2="128" stroke="#D6F1A7" strokeOpacity="0.4" strokeWidth="1" />
    <line x1="180" y1="180" x2="122" y2="238" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
  </svg>
);

export const CellularClusterGraphic: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 320 220"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Molecular lattice lines */}
    <path
      d="M58 112 L118 68 L194 90 L256 54 M118 68 L142 154 L194 90 L248 160 L142 154"
      stroke="#202E07"
      strokeOpacity="0.28"
      strokeWidth="1"
    />
    {/* Abstract biconcave blood cell silhouettes */}
    <g>
      <circle cx="118" cy="68" r="28" fill="#EDF3E4" stroke="#202E07" strokeWidth="1.25" />
      <circle cx="118" cy="68" r="13" stroke="#202E07" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 3" />
    </g>
    <g>
      <circle cx="194" cy="90" r="36" fill="#202E07" />
      <circle cx="194" cy="90" r="18" stroke="#D6F1A7" strokeWidth="1.25" />
      <circle cx="194" cy="90" r="5" fill="#D6F1A7" />
    </g>
    <g>
      <circle cx="142" cy="154" r="24" fill="#FFFFFF" stroke="#202E07" strokeWidth="1.25" />
      <circle cx="142" cy="154" r="10" fill="#D6F1A7" />
    </g>
    <g>
      <circle cx="248" cy="160" r="20" fill="#EDF3E4" stroke="#202E07" strokeOpacity="0.6" strokeWidth="1" />
      <circle cx="248" cy="160" r="7" stroke="#202E07" strokeOpacity="0.5" strokeWidth="1" />
    </g>
    <circle cx="58" cy="112" r="14" fill="#D6F1A7" fillOpacity="0.65" stroke="#202E07" strokeWidth="1" />
    <circle cx="256" cy="54" r="10" fill="#202E07" fillOpacity="0.16" stroke="#202E07" strokeWidth="1" />
    {/* Scale ticks */}
    <line x1="24" y1="196" x2="104" y2="196" stroke="#404040" strokeWidth="1" />
    <line x1="24" y1="191" x2="24" y2="201" stroke="#404040" strokeWidth="1" />
    <line x1="104" y1="191" x2="104" y2="201" stroke="#404040" strokeWidth="1" />
    <text x="24" y="213" fill="#404040" fontSize="9" fontFamily="IBM Plex Mono, monospace">
      CELLULAR SCALE · 7.5 µm REF
    </text>
  </svg>
);

export const UltrasoundWaveGraphic: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 280 180"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="122" y="10" width="36" height="14" rx="3" fill="#202E07" />
    <path d="M128 24 L152 24 L148 34 L132 34 Z" fill="#D6F1A7" stroke="#202E07" strokeWidth="1" />
    <path d="M106 54 A 46 46 0 0 0 174 54" stroke="#202E07" strokeWidth="1.25" />
    <path d="M84 78 A 76 76 0 0 0 196 78" stroke="#202E07" strokeOpacity="0.65" strokeWidth="1.25" strokeDasharray="4 4" />
    <path d="M60 106 A 108 108 0 0 0 220 106" stroke="#202E07" strokeOpacity="0.45" strokeWidth="1.25" />
    <path d="M36 138 A 142 142 0 0 0 244 138" stroke="#202E07" strokeOpacity="0.25" strokeWidth="1.25" />
    <line x1="140" y1="34" x2="48" y2="164" stroke="#202E07" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="2 4" />
    <line x1="140" y1="34" x2="232" y2="164" stroke="#202E07" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="2 4" />
    <line x1="140" y1="34" x2="140" y2="164" stroke="#202E07" strokeOpacity="0.3" strokeWidth="1" />
  </svg>
);

export const RadiologyGridOverlay: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 400 260"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M20 40 V20 H40 M360 20 H380 V40 M20 220 V240 H40 M360 240 H380 V220" stroke="#D6F1A7" strokeWidth="1.5" />
    <line x1="200" y1="24" x2="200" y2="236" stroke="#FFFFFF" strokeOpacity="0.18" strokeDasharray="3 5" />
    <line x1="24" y1="130" x2="376" y2="130" stroke="#FFFFFF" strokeOpacity="0.18" strokeDasharray="3 5" />
    <circle cx="200" cy="130" r="44" stroke="#D6F1A7" strokeOpacity="0.55" strokeWidth="1" />
    <circle cx="200" cy="130" r="4" fill="#D6F1A7" />
  </svg>
);

interface AnatomicalDiagramProps {
  activeId: string;
  onSelect: (hotspot: BodyHotspot) => void;
}

export const AnatomicalBodyDiagram: React.FC<AnatomicalDiagramProps> = ({ activeId, onSelect }) => {
  return (
    <div className="relative mx-auto w-full max-w-[390px] select-none">
      <svg
        viewBox="0 0 400 540"
        className="h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Stylised human anatomical illustration with interactive diagnostic service areas"
      >
        {/* Subtle technical axis grid */}
        <line x1="200" y1="18" x2="200" y2="522" stroke="#FFFFFF" strokeOpacity="0.1" strokeDasharray="3 6" />
        <line x1="36" y1="185" x2="364" y2="185" stroke="#FFFFFF" strokeOpacity="0.08" />
        <line x1="36" y1="258" x2="364" y2="258" stroke="#FFFFFF" strokeOpacity="0.08" />
        <circle cx="200" cy="216" r="148" stroke="#202E07" strokeWidth="1.25" />
        <circle cx="200" cy="216" r="172" stroke="#FFFFFF" strokeOpacity="0.08" strokeDasharray="2 6" />

        {/* Stylised architectural human body outline */}
        <g stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Head & Neck */}
          <ellipse cx="200" cy="76" rx="28" ry="34" strokeOpacity="0.92" />
          <path d="M186 108 V124 C186 130 176 134 152 140" strokeOpacity="0.9" />
          <path d="M214 108 V124 C214 130 224 134 248 140" strokeOpacity="0.9" />

          {/* Shoulders & Arms */}
          <path d="M152 140 C132 146 122 162 117 196 L104 282 C102 292 108 300 116 300 C123 300 128 294 130 282 L144 202" strokeOpacity="0.85" />
          <path d="M248 140 C268 146 278 162 283 196 L296 282 C298 292 292 300 284 300 C277 300 272 294 270 282 L256 202" strokeOpacity="0.85" />

          {/* Torso */}
          <path d="M144 196 L152 296 C153 314 148 334 148 358 L158 498 C159 508 168 514 177 514 C186 514 192 507 193 496 L198 362 H202 L207 496 C208 507 214 514 223 514 C232 514 241 508 242 498 L252 358 C252 334 247 314 248 296 L256 196" strokeOpacity="0.9" />

          {/* Subtle internal anatomical reference lines (ribcage & vascular hints) */}
          <path d="M168 164 C178 156 222 156 232 164" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
          <path d="M164 182 C178 175 222 175 236 182" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
          <path d="M166 200 C180 194 220 194 234 200" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
          <path d="M170 218 C184 213 216 213 230 218" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1" />
          {/* Stylised heart contour */}
          <path
            d="M204 176 C210 168 223 172 222 184 C221 194 210 202 204 206 C198 202 189 193 192 183 C194 176 200 174 204 176 Z"
            stroke={activeId === 'cardiac' ? '#D6F1A7' : '#FFFFFF'}
            strokeOpacity={activeId === 'cardiac' ? '1' : '0.35'}
            strokeWidth="1.25"
            fill={activeId === 'cardiac' ? 'rgba(214,241,167,0.16)' : 'none'}
          />
          {/* Abdominal scan reference oval */}
          <ellipse
            cx="196"
            cy="258"
            rx="32"
            ry="22"
            stroke={activeId === 'imaging' ? '#D6F1A7' : '#FFFFFF'}
            strokeOpacity={activeId === 'imaging' ? '0.95' : '0.22'}
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          {/* Brachial venous line for blood testing */}
          <path
            d="M254 166 L274 242 L284 282"
            stroke={activeId === 'blood' ? '#D6F1A7' : '#FFFFFF'}
            strokeOpacity={activeId === 'blood' ? '0.95' : '0.28'}
            strokeWidth="1.2"
          />
        </g>

        {/* Interactive Diagnostic Hotspots */}
        {BODY_HOTSPOTS.map((spot) => {
          const isActive = spot.id === activeId;
          return (
            <g
              key={spot.id}
              className="cursor-pointer focus:outline-none"
              role="button"
              tabIndex={0}
              aria-label={`Explore ${spot.label}`}
              aria-pressed={isActive}
              onClick={() => onSelect(spot)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(spot);
                }
              }}
            >
              {isActive && (
                <circle
                  cx={spot.coords.x}
                  cy={spot.coords.y}
                  r="24"
                  fill="#202E07"
                  fillOpacity="0.65"
                  stroke="#D6F1A7"
                  strokeWidth="1.2"
                  className="animate-breathe"
                />
              )}
              <circle
                cx={spot.coords.x}
                cy={spot.coords.y}
                r={isActive ? '12' : '10'}
                fill={isActive ? '#D6F1A7' : '#202E07'}
                stroke="#D6F1A7"
                strokeWidth="1.6"
              />
              <circle
                cx={spot.coords.x}
                cy={spot.coords.y}
                r="3.5"
                fill={isActive ? '#000000' : '#D6F1A7'}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackSubtitle?: string;
  loading?: 'lazy' | 'eager';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel = 'Klara Diagnostics',
  fallbackSubtitle = 'Facility photography pending centre upload',
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#F8F9F6] border border-[#E9EBE5] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#202E07]/40"
        >
          <rect x="4" y="4" width="40" height="40" rx="4" stroke="currentColor" strokeWidth="1.25" strokeDasharray="3 3" />
          <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.25" />
          <path d="M24 18V30M18 24H30" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <p className="font-display text-sm font-medium text-black">{fallbackLabel}</p>
        <p className="mt-1 font-mono text-[11px] text-[#404040]">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
