import React, { useEffect, useState } from 'react';
import GoldenAtmosphere from './GoldenAtmosphere';

function getTimeRemaining(targetISO) {
  const target = new Date(targetISO).getTime();
  const now = Date.now();
  const diff = Number.isNaN(target) ? 0 : Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
}

export default function HeroSection({ data, isEntered = false }) {
  const [countdown, setCountdown] = useState(() => getTimeRemaining(data.weddingDateISO));

  useEffect(() => {
    setCountdown(getTimeRemaining(data.weddingDateISO));
    const timer = window.setInterval(() => {
      setCountdown(getTimeRemaining(data.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [data.weddingDateISO]);

  const boxes = [
    { value: countdown.days, label: 'DAYS' },
    { value: countdown.hours, label: 'HOURS' },
    { value: countdown.mins, label: 'MINS' },
    { value: countdown.secs, label: 'SECS' },
  ];

  return (
    <section
      id="couple"
      className={`hero-section ${isEntered ? 'is-entered' : ''}`}
      aria-label="Couple Introduction"
    >
      <img
        src="/images/hero-mandapam.jpg"
        alt="Traditional South Indian temple wedding backdrop with bride and groom on the left, grand temple gopuram in the center, and Lord Murugan with peacock on the right"
        className="hero-bg-art"
      />

      <GoldenAtmosphere tone="gold" showBlossoms={false} />

      <div className="hero-content" data-parallax="14">
        <p className="hero-quote hero-anim hero-anim--1">{data.quote}</p>

        <div className="hero-names">
          <h1 className="hero-name hero-anim hero-anim--2">{data.groomName}</h1>
          <p className="hero-connector hero-anim hero-anim--3">{data.connector}</p>
          <p className="hero-name hero-anim hero-anim--4">{data.brideName}</p>
        </div>

        <div
          className="countdown-row hero-anim hero-anim--5"
          role="timer"
          aria-live="off"
          aria-label="Countdown to the wedding"
        >
          {boxes.map((box, idx) => (
            <div
              key={box.label}
              className="countdown-card"
              style={{ '--card-idx': idx }}
            >
              <span key={box.value} className="countdown-num">
                {box.value}
              </span>
              <span className="countdown-label">{box.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
