import React from 'react';

/**
 * Carved golden temple side pillar framing Sections 1, 2, and 3,
 * complete with sculpted capital, vertical fluting, and glowing brass vilakku lamp at the base.
 */
export function TemplePillar({ side = 'left', showLamp = true }) {
  const isRight = side === 'right';
  return (
    <div
      aria-hidden="true"
      className={`temple-pillar temple-pillar--${side}`}
      style={{ transform: isRight ? 'scaleX(-1)' : undefined }}
    >
      <svg
        viewBox="0 0 64 900"
        preserveAspectRatio="none"
        className="temple-pillar-svg"
      >
        <defs>
          <linearGradient id={`pillarGold-${side}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B1D06" />
            <stop offset="18%" stopColor="#8C5819" />
            <stop offset="42%" stopColor="#D7A144" />
            <stop offset="56%" stopColor="#F1C96F" />
            <stop offset="76%" stopColor="#9C641C" />
            <stop offset="100%" stopColor="#2A1203" />
          </linearGradient>
          <linearGradient id={`pillarBand-${side}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4A2609" />
            <stop offset="50%" stopColor="#F6D788" />
            <stop offset="100%" stopColor="#4A2609" />
          </linearGradient>
          <radialGradient id={`lampGlow-${side}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 224, 125, 0.95)" />
            <stop offset="40%" stopColor="rgba(255, 168, 45, 0.48)" />
            <stop offset="100%" stopColor="rgba(255, 130, 10, 0)" />
          </radialGradient>
        </defs>

        {/* Main carved shaft */}
        <rect x="0" y="0" width="64" height="900" fill={`url(#pillarGold-${side})`} />

        {/* Vertical relief grooves */}
        <rect x="12" y="95" width="3" height="710" fill="rgba(45,18,4,0.5)" />
        <rect x="26" y="95" width="4" height="710" fill="rgba(255,226,154,0.35)" />
        <rect x="40" y="95" width="3" height="710" fill="rgba(45,18,4,0.45)" />
        <rect x="52" y="0" width="4" height="900" fill="rgba(28,11,2,0.75)" />

        {/* Top temple capital */}
        <rect x="0" y="0" width="64" height="34" fill={`url(#pillarBand-${side})`} />
        <path d="M0 34 Q32 52 64 34 L64 56 L0 56 Z" fill="#5D320C" />
        <rect x="2" y="56" width="60" height="10" rx="2" fill={`url(#pillarBand-${side})`} />
        <path
          d="M6 68 C16 86, 48 86, 58 68 Z"
          fill="#8F5919"
          stroke="#F0C76E"
          strokeWidth="1.2"
        />

        {/* Mid ornamental collar rings */}
        <rect x="2" y="290" width="60" height="12" rx="3" fill={`url(#pillarBand-${side})`} />
        <circle cx="32" cy="322" r="9" fill="#5A2F0B" stroke="#F0C76E" strokeWidth="1.5" />
        <circle cx="32" cy="322" r="4" fill="#F6D788" />

        <rect x="2" y="560" width="60" height="12" rx="3" fill={`url(#pillarBand-${side})`} />
        <circle cx="32" cy="592" r="9" fill="#5A2F0B" stroke="#F0C76E" strokeWidth="1.5" />
        <circle cx="32" cy="592" r="4" fill="#F6D788" />

        {/* Base pedestal */}
        <rect x="0" y="790" width="64" height="14" rx="2" fill={`url(#pillarBand-${side})`} />
        <path d="M0 804 L64 804 L64 845 L0 845 Z" fill="#63350D" />
        <rect x="0" y="845" width="64" height="55" fill={`url(#pillarBand-${side})`} />
      </svg>

      {showLamp && (
        <div className="pillar-lamp" style={{ transform: isRight ? 'scaleX(-1)' : undefined }}>
          <svg viewBox="0 0 60 90" className="pillar-lamp-svg">
            <defs>
              <radialGradient id={`flameAura-${side}`} cx="50%" cy="32%" r="48%">
                <stop offset="0%" stopColor="rgba(255,244,184,0.98)" />
                <stop offset="35%" stopColor="rgba(255,180,60,0.55)" />
                <stop offset="100%" stopColor="rgba(255,120,0,0)" />
              </radialGradient>
            </defs>
            <circle cx="30" cy="24" r="24" fill={`url(#flameAura-${side})`} className="lamp-flicker" />
            {/* Flame */}
            <path
              d="M30 11 C34 19, 35 25, 30 29 C25 25, 26 19, 30 11 Z"
              fill="#FFF4B8"
              className="lamp-flicker"
            />
            <path d="M30 16 C32 21, 32.5 24, 30 27 C27.5 24, 28 21, 30 16 Z" fill="#FF9E1B" />
            {/* Brass vilakku dish & stand */}
            <path d="M16 30 Q30 38 44 30 L38 38 L22 38 Z" fill="#E8B954" stroke="#855211" strokeWidth="1" />
            <rect x="27" y="38" width="6" height="28" rx="2" fill="#D59E3A" />
            <ellipse cx="30" cy="52" rx="7" ry="3" fill="#F3CE74" />
            <path d="M18 72 Q30 64 42 72 L46 80 L14 80 Z" fill="#C48929" stroke="#7A480D" strokeWidth="1" />
          </svg>
        </div>
      )}
    </div>
  );
}

/**
 * Ornate symmetrical carved maroon temple double door SVG panel (left or right half).
 */
export function CarvedMaroonDoorHalf({ side = 'left' }) {
  const isRight = side === 'right';
  return (
    <svg
      viewBox="0 0 220 900"
      preserveAspectRatio="none"
      className="door-panel-svg"
      style={{ transform: isRight ? 'scaleX(-1)' : undefined }}
    >
      <defs>
        <linearGradient id={`maroonWood-${side}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#360508" />
          <stop offset="45%" stopColor="#520A10" />
          <stop offset="100%" stopColor="#280305" />
        </linearGradient>
        <linearGradient id={`goldTrim-${side}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8E5B1C" />
          <stop offset="50%" stopColor="#F2CE74" />
          <stop offset="100%" stopColor="#7C4D14" />
        </linearGradient>
      </defs>

      {/* Rich maroon carved wood background */}
      <rect x="0" y="0" width="220" height="900" fill={`url(#maroonWood-${side})`} />

      {/* Outer brass/gold border along center seam and outer frame */}
      <rect x="12" y="16" width="198" height="868" fill="none" stroke={`url(#goldTrim-${side})`} strokeWidth="2.5" opacity="0.65" />
      <rect x="22" y="28" width="180" height="844" fill="none" stroke="#B68032" strokeWidth="1.2" opacity="0.5" />

      {/* Upper carved coffered panel */}
      <rect x="30" y="52" width="164" height="225" rx="6" fill="#3B0609" stroke="#C8943E" strokeWidth="2" opacity="0.9" />
      <rect x="40" y="62" width="144" height="205" rx="4" fill="none" stroke="#9B6622" strokeWidth="1.2" />
      <circle cx="112" cy="164" r="48" fill="#2E0406" stroke="#C8943E" strokeWidth="1.6" />
      <circle cx="112" cy="164" r="34" fill="none" stroke="#E5B95E" strokeWidth="1" strokeDasharray="4 4" />
      {/* Lotus mandala petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={deg}
          cx="112"
          cy="142"
          rx="8"
          ry="18"
          fill="#681218"
          stroke="#D4A148"
          strokeWidth="0.9"
          transform={`rotate(${deg} 112 164)`}
        />
      ))}
      <circle cx="112" cy="164" r="10" fill="#D4A148" />

      {/* Middle carved arch medallion panel */}
      <rect x="30" y="302" width="164" height="275" rx="6" fill="#3E070A" stroke="#D19E47" strokeWidth="2" />
      <path
        d="M46 560 L46 375 Q112 318 178 375 L178 560 Z"
        fill="#2C0406"
        stroke="#BA8433"
        strokeWidth="1.5"
      />
      <circle cx="112" cy="448" r="42" fill="#4B0B10" stroke="#E6BD65" strokeWidth="1.6" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <ellipse
          key={deg}
          cx="112"
          cy="428"
          rx="5"
          ry="15"
          fill="#70151B"
          stroke="#E0B55B"
          strokeWidth="0.8"
          transform={`rotate(${deg} 112 448)`}
        />
      ))}
      <circle cx="112" cy="448" r="9" fill="#E8C26B" />

      {/* Brass studs grid */}
      {[90, 240, 340, 540, 635, 810].map((y) => (
        <g key={y}>
          <circle cx="204" cy={y} r="4.5" fill="#E5BA5E" stroke="#6E410D" strokeWidth="1" />
          <circle cx="38" cy={y} r="3.5" fill="#C4913A" />
        </g>
      ))}

      {/* Lower carved panel */}
      <rect x="30" y="602" width="164" height="240" rx="6" fill="#3B0609" stroke="#C8943E" strokeWidth="2" />
      <rect x="42" y="614" width="140" height="216" rx="4" fill="none" stroke="#9B6622" strokeWidth="1.2" />
      <circle cx="112" cy="722" r="46" fill="#2E0406" stroke="#C8943E" strokeWidth="1.6" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={deg}
          cx="112"
          cy="700"
          rx="8"
          ry="18"
          fill="#681218"
          stroke="#D4A148"
          strokeWidth="0.9"
          transform={`rotate(${deg} 112 722)`}
        />
      ))}
      <circle cx="112" cy="722" r="10" fill="#D4A148" />

      {/* Brass door pull ring near center edge */}
      <circle cx="192" cy="452" r="13" fill="none" stroke="#F0C96D" strokeWidth="3.5" />
      <circle cx="192" cy="440" r="5" fill="#F2CE74" stroke="#6E410D" strokeWidth="1" />

      {/* Center seam trim */}
      <rect x="215" y="0" width="5" height="900" fill={`url(#goldTrim-${side})`} />
    </svg>
  );
}

/**
 * Hanging golden/jasmine/marigold festival toran garland used at the top of the opening doors
 * and the transition between Grateful Hearts and Our Families.
 */
export function GarlandToran({ variant = 'gold-jasmine' }) {
  const isMarigold = variant === 'marigold';
  return (
    <div aria-hidden="true" className={`garland-toran garland-toran--${variant}`}>
      <svg viewBox="0 0 440 86" preserveAspectRatio="none" className="garland-toran-svg">
        {/* Draping curves */}
        <path
          d="M0,4 Q75,46 146,12 Q220,54 294,12 Q365,46 440,4"
          fill="none"
          stroke={isMarigold ? '#2F6A2E' : '#D9AE52'}
          strokeWidth="4"
        />
        <path
          d="M0,10 Q75,54 146,18 Q220,62 294,18 Q365,54 440,10"
          fill="none"
          stroke={isMarigold ? '#FFFDF5' : '#F6E0A2'}
          strokeWidth="5"
          strokeDasharray="3 6"
          strokeLinecap="round"
        />

        {/* Mango leaves along top edge when marigold variant */}
        {isMarigold &&
          Array.from({ length: 18 }).map((_, i) => {
            const x = 14 + i * 24;
            return (
              <path
                key={i}
                d={`M${x},2 Q${x + 6},18 ${x},30 Q${x - 6},18 ${x},2 Z`}
                fill={i % 2 === 0 ? '#3D7E33' : '#4E9440'}
                stroke="#295922"
                strokeWidth="0.6"
              />
            );
          })}

        {/* Hanging floral tassels */}
        {[24, 72, 146, 220, 294, 368, 416].map((x, idx) => {
          const drop = idx % 2 === 0 ? 58 : 42;
          return (
            <g key={x}>
              <line
                x1={x}
                y1="14"
                x2={x}
                y2={drop}
                stroke={isMarigold ? '#FFF9EB' : '#F4D57F'}
                strokeWidth="3"
                strokeDasharray="2 5"
                strokeLinecap="round"
              />
              <circle
                cx={x}
                cy={drop + 4}
                r={isMarigold ? 7.5 : 5.5}
                fill={isMarigold ? '#F18B1C' : '#E7BC59'}
              />
              <circle
                cx={x}
                cy={drop + 4}
                r={isMarigold ? 3.5 : 2.5}
                fill={isMarigold ? '#FDBE3B' : '#FFF1B8'}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Delicate horizontal filigree divider matching Our Families section.
 */
export function FiligreeDivider({ tone = 'gold' }) {
  const stroke = tone === 'light' ? 'rgba(235, 200, 130, 0.7)' : 'rgba(139, 102, 58, 0.55)';
  return (
    <div aria-hidden="true" className="filigree-divider">
      <svg viewBox="0 0 220 20" className="filigree-svg">
        <line x1="10" y1="10" x2="88" y2="10" stroke={stroke} strokeWidth="0.8" />
        <path
          d="M95 10 C100 4, 106 4, 110 10 C114 16, 120 16, 125 10 C120 4, 114 4, 110 10 C106 16, 100 16, 95 10 Z"
          fill="none"
          stroke={stroke}
          strokeWidth="1"
        />
        <circle cx="110" cy="10" r="2" fill={stroke} />
        <line x1="132" y1="10" x2="210" y2="10" stroke={stroke} strokeWidth="0.8" />
      </svg>
    </div>
  );
}

/**
 * Semi-circular lotus mandala flourish between Our Families and The Wedding.
 */
export function MandalaBridge() {
  return (
    <div aria-hidden="true" className="mandala-bridge">
      <svg viewBox="0 0 320 110" className="mandala-bridge-svg">
        <g transform="translate(160, 55)" fill="none" stroke="rgba(164, 125, 72, 0.34)" strokeWidth="1">
          <circle cx="0" cy="0" r="18" />
          <circle cx="0" cy="0" r="32" strokeDasharray="3 3" />
          <circle cx="0" cy="0" r="46" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <path
              key={deg}
              d="M0,-18 Q8,-34 0,-46 Q-8,-34 0,-18 Z"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
        <line x1="12" y1="55" x2="102" y2="55" stroke="rgba(164, 125, 72, 0.25)" strokeWidth="1" />
        <line x1="218" y1="55" x2="308" y2="55" stroke="rgba(164, 125, 72, 0.25)" strokeWidth="1" />
      </svg>
    </div>
  );
}
