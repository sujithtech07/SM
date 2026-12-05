import React from 'react';
import { Compass, Train, ChevronRight } from 'lucide-react';

export default function TravelSection({ data }) {
  return (
    <section
      id="travel"
      className="travel-section"
      aria-labelledby="guest-guide-title"
    >
      <div className="travel-inner">
        {/* Section Intro */}
        <header className="section-header-centered">
          <p className="guide-pill-eyebrow" data-reveal="up">
            <Compass size={12} aria-hidden="true" />
            <span>{data.guideEyebrow}</span>
          </p>
          <h2
            id="guest-guide-title"
            className="section-title-dark"
            data-reveal="up"
            data-reveal-delay="1"
          >
            {data.guideTitle}
          </h2>
          <p className="guide-subtitle" data-reveal="up" data-reveal-delay="2">
            {data.guideSubtitle}
          </p>
        </header>

        {/* Main Travel & Transportation Card */}
        <div className="travel-card" data-reveal="up" data-reveal-delay="2">
          {/* Faded Editorial Pollachi Header */}
          <div className="travel-hero-banner">
            <img
              src="/images/travel-pollachi.jpg"
              alt="Scenic green fields and Western Ghats mountains of Pollachi"
              className="travel-hero-img parallax-media"
              data-parallax="14"
            />
            <div className="travel-hero-fade" aria-hidden="true" />
            <div className="travel-hero-overlay">
              <p className="eyebrow-brown">{data.cardEyebrow}</p>
              <h3 className="travel-to-title">
                <span className="travel-to-prefix">{data.cardTitlePrefix}</span>
                <span className="travel-to-dest">{data.destination}</span>
              </h3>
              <div className="travel-special-row">
                <span className="travel-special-line" aria-hidden="true" />
                <span className="travel-special-tag">{data.cardTag}</span>
                <span className="travel-special-line" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Destination Strip */}
          <div className="travel-dest-strip">
            <span className="travel-dest-label">{data.destinationLabel}</span>
            <span className="travel-dest-value">{data.destination}</span>
          </div>

          {/* Section 8: Transportation - Nearby Major Stations */}
          <div className="travel-block">
            <h4 className="travel-subheading">
              <Train size={13} aria-hidden="true" />
              <span>{data.stationsTitle}</span>
            </h4>
            <div className="stations-grid">
              {data.stations.map((st, idx) => (
                <div
                  key={idx}
                  className="station-card"
                  data-reveal="scale"
                  data-reveal-delay={String(Math.min(3, idx + 1))}
                >
                  <p className="station-name">{st.name}</p>
                  <p className="station-dist">{st.distance}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Train & Transit Options */}
          <div className="travel-block">
            <h4 className="travel-subheading">
              <Train size={13} aria-hidden="true" />
              <span>{data.trainsTitle}</span>
            </h4>
            <div className="trains-list">
              {data.trainRoutes.map((route, idx) => (
                <div
                  key={idx}
                  className="train-route-row"
                  data-reveal="up"
                  data-reveal-delay={String(Math.min(3, idx + 1))}
                >
                  <div className="train-from-col">
                    <span className="train-from-label">FROM</span>
                    <span className="train-from-city">{route.from}</span>
                  </div>
                  <div className="train-options-col">
                    {route.options.map((opt, oIdx) => (
                      <p key={oIdx} className="train-option-item">
                        <ChevronRight size={12} aria-hidden="true" />
                        <span>{opt}</span>
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Need Help Planning Box */}
          <div className="travel-help-box">
            <span className="travel-help-badge" aria-hidden="true">
              P
            </span>
            <div>
              <p className="travel-help-title">{data.helpTitle}</p>
              <p className="travel-help-text">{data.helpText}</p>
              {data.helpContact && (
                <p className="travel-help-contact">{data.helpContact}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
