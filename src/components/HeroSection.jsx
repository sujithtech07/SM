import React, { useEffect, useState } from 'react';
import GoldenAtmosphere from './GoldenAtmosphere';

function getElapsedLoveStory(startISO) {
  const start = new Date(startISO);
  const now = new Date();

  if (Number.isNaN(start.getTime()) || now <= start) {
    return {
      years: '00',
      months: '00',
      days: '00',
    };
  }

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthDays;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return {
    years: String(Math.max(0, years)).padStart(2, '0'),
    months: String(Math.max(0, months)).padStart(2, '0'),
    days: String(Math.max(0, days)).padStart(2, '0'),
  };
}

export default function HeroSection({ data, isEntered = false }) {
  const startISO = data.loveStoryStartISO || '2017-06-08T00:00:00+05:30';
  const [elapsed, setElapsed] = useState(() => getElapsedLoveStory(startISO));

  useEffect(() => {
    setElapsed(getElapsedLoveStory(startISO));
    const timer = window.setInterval(() => {
      setElapsed(getElapsedLoveStory(startISO));
    }, 60000);
    return () => window.clearInterval(timer);
  }, [startISO]);

  const boxes = [
    { value: elapsed.years, label: 'YEARS' },
    { value: elapsed.months, label: 'MONTHS' },
    { value: elapsed.days, label: 'DAYS' },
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
          className="love-story-wrap hero-anim hero-anim--5"
          role="timer"
          aria-live="off"
          aria-label="Our Love Story elapsed time since June 8, 2017"
        >
          <p className="love-story-heading">
            {data.loveStoryHeading || 'Our Love Story Began ❤️'}
          </p>

          <div className="countdown-row countdown-row--3">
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
      </div>
    </section>
  );
}
