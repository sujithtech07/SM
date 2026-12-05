import React from 'react';

const MOTES = [
  { left: '12%', top: '18%', size: 5, delay: '0s', duration: '7s' },
  { left: '84%', top: '24%', size: 6, delay: '1.2s', duration: '8.5s' },
  { left: '22%', top: '62%', size: 4, delay: '2.1s', duration: '6.8s' },
  { left: '78%', top: '58%', size: 5, delay: '0.6s', duration: '9s' },
  { left: '48%', top: '34%', size: 4, delay: '3.1s', duration: '7.6s' },
  { left: '66%', top: '76%', size: 6, delay: '1.8s', duration: '8.2s' },
];

const BLOSSOMS = [
  { left: '10%', top: '26%', kind: 'jasmine', delay: '0.4s', duration: '9s' },
  { left: '86%', top: '42%', kind: 'petal', delay: '1.9s', duration: '10.5s' },
  { left: '14%', top: '74%', kind: 'petal', delay: '3.2s', duration: '9.8s' },
  { left: '82%', top: '16%', kind: 'jasmine', delay: '2.5s', duration: '11s' },
];

/**
 * Subtle decorative golden glowing motes and floating flower elements
 * placed along section edges with pointer-events disabled.
 */
export default function GoldenAtmosphere({ showBlossoms = true, tone = 'gold' }) {
  return (
    <div className={`atmosphere-layer atmosphere-layer--${tone}`} aria-hidden="true">
      {MOTES.map((m, idx) => (
        <span
          key={`mote-${idx}`}
          className="golden-mote"
          style={{
            left: m.left,
            top: m.top,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animationDelay: m.delay,
            animationDuration: m.duration,
          }}
        />
      ))}

      {showBlossoms &&
        BLOSSOMS.map((b, idx) => (
          <span
            key={`blossom-${idx}`}
            className="floating-blossom"
            style={{
              left: b.left,
              top: b.top,
              animationDelay: b.delay,
              animationDuration: b.duration,
            }}
          >
            {b.kind === 'jasmine' ? (
              <svg viewBox="0 0 24 24" className="floating-blossom-svg">
                {[0, 72, 144, 216, 288].map((deg) => (
                  <path
                    key={deg}
                    d="M12 12 Q14.8 6.5 12 2.2 Q9.2 6.5 12 12 Z"
                    fill="rgba(255, 250, 238, 0.85)"
                    stroke="rgba(218, 184, 120, 0.4)"
                    strokeWidth="0.5"
                    transform={`rotate(${deg} 12 12)`}
                  />
                ))}
                <circle cx="12" cy="12" r="2.1" fill="#E8BE5A" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" className="floating-blossom-svg">
                <path
                  d="M10 2 C15 4, 16 12, 10 17 C4 12, 5 4, 10 2 Z"
                  fill="rgba(196, 52, 68, 0.72)"
                />
              </svg>
            )}
          </span>
        ))}
    </div>
  );
}
