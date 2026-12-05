import React from 'react';
import { Flame, Heart, MapPin, Navigation } from 'lucide-react';
import GoldenAtmosphere from './GoldenAtmosphere';

export default function ReceptionSection({ data }) {
  return (
    <section
      id="reception"
      className="reception-section"
      aria-labelledby="reception-title"
    >
      <img
        src="/images/reception-bg.jpg"
        alt=""
        className="reception-bg-art parallax-media"
        data-parallax="24"
      />
      <div className="reception-scrim" aria-hidden="true" />

      <GoldenAtmosphere tone="crimson" showBlossoms />

      <div className="reception-inner">
        <header className="section-header-centered">
          <h2 id="reception-title" className="section-title-gold" data-reveal="up">
            {data.title}
          </h2>
          <p className="reception-subtitle" data-reveal="up" data-reveal-delay="1">
            {data.subtitle}
          </p>
          <p className="eyebrow-gold mt-location" data-reveal="up" data-reveal-delay="2">
            {data.locationLabel}
          </p>
          <p className="location-heading-gold" data-reveal="up" data-reveal-delay="2">
            {data.locationName}
          </p>
        </header>

        {/* Event Glass Card */}
        <div className="reception-glass-card" data-reveal="up" data-reveal-delay="2">
          <div className="reception-date-col">
            <span className="reception-day-num">{data.dayNum}</span>
            <span className="reception-month">{data.month}</span>
            <span className="reception-weekday">{data.weekday}</span>
          </div>

          <div className="reception-event-inner">
            <span className="reception-icon-circle" aria-hidden="true">
              <Flame size={16} />
            </span>
            <div>
              <p className="reception-event-name">{data.eventTitle}</p>
              <p className="reception-event-time">
                {data.eventTime}
                <Heart
                  size={11}
                  className="inline-heart-accent"
                  fill="#F3C978"
                  color="#F3C978"
                  aria-hidden="true"
                />
              </p>
            </div>
          </div>
        </div>

        {/* Venue Glass Card */}
        <div className="reception-venue-card" data-reveal="scale" data-reveal-delay="3">
          <p className="eyebrow-gold">{data.venueEyebrow}</p>
          <h3 className="venue-name-gold">{data.venueName}</h3>
          <p className="venue-address-gold">
            <MapPin size={13} aria-hidden="true" />
            <span>{data.venueAddress}</span>
          </p>
          <a
            href={data.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-directions-gold"
          >
            <Navigation size={14} aria-hidden="true" />
            <span>GET DIRECTIONS</span>
          </a>
        </div>
      </div>
    </section>
  );
}
