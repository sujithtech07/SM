import React from 'react';
import { MapPin, Navigation, Sparkles, Heart, Flame, Gem } from 'lucide-react';
import GoldenAtmosphere from './GoldenAtmosphere';

function EventIcon({ type }) {
  switch (type) {
    case 'welcome':
      return <Sparkles size={15} />;
    case 'rings':
      return <Gem size={15} />;
    case 'ceremony':
    default:
      return <Flame size={15} />;
  }
}

export default function WeddingSection({ data }) {
  return (
    <section
      id="wedding"
      className="wedding-section"
      aria-labelledby="wedding-title"
    >
      <GoldenAtmosphere tone="gold" showBlossoms />

      <div className="wedding-inner">
        <header className="section-header-centered">
          <h2 id="wedding-title" className="section-title-dark" data-reveal="up">
            {data.title}
          </h2>
          <p className="section-subtitle-italic" data-reveal="up" data-reveal-delay="1">
            {data.subtitle}
          </p>
          <p className="eyebrow-brown mt-location" data-reveal="up" data-reveal-delay="2">
            {data.locationLabel}
          </p>
          <p className="location-heading-dark" data-reveal="up" data-reveal-delay="2">
            {data.locationName}
          </p>
        </header>

        {/* Events Schedule Glass Container */}
        <div className="wedding-schedule-panel" data-reveal="up" data-reveal-delay="2">
          {data.days.map((day, idx) => (
            <div
              key={`${day.dayNum}-${idx}`}
              className={`schedule-day-row ${idx > 0 ? 'has-top-border' : ''}`}
              data-reveal="up"
              data-reveal-delay={String(Math.min(3, idx + 1))}
            >
              <div className="schedule-date-col">
                <span className="schedule-day-num">{day.dayNum}</span>
                <span className="schedule-month">{day.month}</span>
                <span className="schedule-weekday">{day.weekday}</span>
              </div>

              <div className="schedule-events-col">
                {day.events.map((ev, eIdx) => (
                  <div key={eIdx} className="schedule-event-card">
                    <span className="event-icon-circle" aria-hidden="true">
                      <EventIcon type={ev.icon} />
                    </span>
                    <div className="event-meta">
                      <p className="event-name">{ev.title}</p>
                      <p className="event-time">
                        {ev.time}
                        {ev.highlight && (
                          <Heart
                            size={11}
                            className="inline-heart-accent"
                            fill="#B83B3B"
                            color="#B83B3B"
                            aria-hidden="true"
                          />
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Venue Card */}
        <div className="venue-banner-backdrop" data-reveal="scale" data-reveal-delay="2">
          <div className="wedding-venue-card">
            <p className="eyebrow-brown">{data.venueEyebrow}</p>
            <h3 className="venue-name-dark">{data.venueName}</h3>
            <p className="venue-address-dark">
              <MapPin size={13} aria-hidden="true" />
              <span>{data.venueAddress}</span>
            </p>
            <a
              href={data.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-directions-maroon"
            >
              <Navigation size={14} aria-hidden="true" />
              <span>GET DIRECTIONS</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
