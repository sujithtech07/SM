import React, { useState } from 'react';
import { GarlandToran, TemplePillar } from './OrnamentalDecor';
import GoldenAtmosphere from './GoldenAtmosphere';

export default function GratefulHeartsSection({ data }) {
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  return (
    <section
      id="grateful-hearts"
      className="grateful-section"
      aria-labelledby="grateful-title"
    >
      <img
        src="/images/grateful-hearts-bg.jpg"
        alt="South Indian bride and groom standing together in warm golden temple light"
        className="grateful-bg-photo parallax-media"
        data-parallax="22"
      />
      <div className="grateful-scrim" aria-hidden="true" />

      <GoldenAtmosphere tone="amber" showBlossoms />

      {/* Continuing Carved Golden Pillars */}
      <TemplePillar side="left" showLamp={false} />
      <TemplePillar side="right" showLamp={false} />

      <div className="grateful-inner">
        <header className="grateful-header">
          <p className="eyebrow-light" data-reveal="up">
            {data.eyebrow}
          </p>
          <h2
            id="grateful-title"
            className="section-title-light"
            data-reveal="up"
            data-reveal-delay="1"
          >
            {data.title}
          </h2>
        </header>

        <div className="grateful-card-wrap" data-reveal="scale" data-reveal-delay="2">
          {!isLetterOpen ? (
            <button
              type="button"
              className="envelope-card"
              onClick={() => setIsLetterOpen(true)}
              aria-expanded="false"
            >
              <span className="envelope-inner-frame">
                <span className="envelope-script">{data.envelopeScript}</span>
                <span className="envelope-subtext">{data.envelopeSubtext}</span>
              </span>
            </button>
          ) : (
            <div
              className="letter-card"
              role="region"
              aria-label="Invitation letter"
            >
              <div className="letter-inner-border">
                <p className="letter-eyebrow">{data.letterEyebrow}</p>
                <p className="letter-body">{data.letterBody}</p>
                <p className="letter-signature">{data.letterSignature}</p>
                <button
                  type="button"
                  className="letter-collapse-btn"
                  onClick={() => setIsLetterOpen(false)}
                  aria-label="Fold message card"
                >
                  Close note
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Mango Leaf & Marigold Garland transition */}
      <div className="grateful-bottom-garland">
        <GarlandToran variant="marigold" />
      </div>
    </section>
  );
}
