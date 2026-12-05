import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Landmark,
  MapPin,
  Mountain,
  Trees,
  Waves,
} from 'lucide-react';

function PlaceIcon({ type }) {
  switch (type) {
    case 'waves':
      return <Waves size={18} />;
    case 'mountain':
      return <Mountain size={18} />;
    case 'trees':
      return <Trees size={18} />;
    case 'landmark':
    default:
      return <Landmark size={18} />;
  }
}

export default function ExploreCarousel({ data }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const places = data.places || [];
  const total = places.length;

  const getNearestIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return 0;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    Array.from(track.children).forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }, []);

  const scrollToIndex = useCallback(
    (targetIdx) => {
      const track = trackRef.current;
      if (!track || total === 0) return;
      const wrapped = ((targetIdx % total) + total) % total;
      const slide = track.children[wrapped];
      if (!slide) return;
      const targetLeft =
        slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
      setActiveIndex(wrapped);
      setAnnouncement(`Slide ${wrapped + 1} of ${total}: ${places[wrapped]?.title || ''}`);
      track.scrollTo({
        left: Math.max(0, targetLeft),
      });
    },
    [places, total]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let settleTimer = 0;

    const syncActive = (announce = false) => {
      const idx = getNearestIndex();
      setActiveIndex(idx);
      if (announce) {
        setAnnouncement(`Slide ${idx + 1} of ${total}: ${places[idx]?.title || ''}`);
      }
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => syncActive(false));
      if (!('onscrollend' in window)) {
        clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => syncActive(true), 120);
      }
    };

    const onScrollEnd = () => syncActive(true);

    track.addEventListener('scroll', onScroll, { passive: true });
    if ('onscrollend' in window) {
      track.addEventListener('scrollend', onScrollEnd);
    }

    return () => {
      track.removeEventListener('scroll', onScroll);
      if ('onscrollend' in window) {
        track.removeEventListener('scrollend', onScrollEnd);
      }
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
    };
  }, [getNearestIndex, places, total]);

  return (
    <section
      id="explore"
      className="explore-section"
      aria-roledescription="carousel"
      aria-label="Places to Explore around Pollachi"
    >
      <div className="explore-inner">
        <header className="section-header-centered explore-header">
          <p className="eyebrow-brown" data-reveal="up">
            {data.eyebrow}
          </p>
          <h2 className="section-title-dark" data-reveal="up" data-reveal-delay="1">
            {data.titleLine1}
            <br />
            {data.titleLine2}
          </h2>
          <p className="guide-subtitle" data-reveal="up" data-reveal-delay="2">
            {data.subtitle}
          </p>
        </header>

        {/* Native Scroll-Snap Carousel Track */}
        <div
          ref={trackRef}
          className="explore-track"
          tabIndex={0}
          role="group"
          aria-label="Pollachi places"
          data-reveal="up"
          data-reveal-delay="2"
        >
          {places.map((place, idx) => (
            <article
              key={place.id || idx}
              className="explore-card"
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${total}: ${place.title}`}
            >
              <div className="explore-img-wrap">
                <img
                  src={place.image}
                  alt={place.title}
                  className="explore-img"
                  decoding="async"
                />
                <span className="explore-counter-pill" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              </div>

              <div className="explore-badge-circle" aria-hidden="true">
                <PlaceIcon type={place.icon} />
              </div>

              <div className="explore-card-body">
                <p className="explore-card-eyebrow">{place.eyebrow}</p>
                <h3 className="explore-card-title">{place.title}</h3>
                <p className="explore-card-desc">{place.description}</p>

                <ul className="explore-spots-list">
                  {place.spots.map((spot, sIdx) => (
                    <li key={sIdx} className="explore-spot-item">
                      <MapPin size={11} aria-hidden="true" />
                      <span>{spot}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Accessible Status Region */}
        <p className="visually-hidden" role="status" aria-live="polite">
          {announcement}
        </p>

        {/* Prev / Markers / Next Controls */}
        <div className="explore-controls">
          <button
            type="button"
            className="explore-arrow-btn"
            onClick={() => scrollToIndex(activeIndex - 1)}
            aria-label="Previous place"
          >
            <ArrowLeft size={15} />
          </button>

          <nav className="explore-markers" aria-label="Choose a destination">
            {places.map((place, idx) => (
              <button
                key={place.id || idx}
                type="button"
                className={`explore-marker-dot ${idx === activeIndex ? 'is-active' : ''}`}
                aria-label={`Go to slide ${idx + 1}: ${place.title}`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                onClick={() => scrollToIndex(idx)}
              />
            ))}
          </nav>

          <button
            type="button"
            className="explore-arrow-btn"
            onClick={() => scrollToIndex(activeIndex + 1)}
            aria-label="Next place"
          >
            <ArrowRight size={15} />
          </button>
        </div>

        <p className="explore-swipe-hint">
          <Compass size={11} aria-hidden="true" />
          <span>SWIPE TO EXPLORE</span>
        </p>
      </div>
    </section>
  );
}
