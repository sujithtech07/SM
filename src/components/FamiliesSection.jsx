import React from 'react';
import { FiligreeDivider, MandalaBridge } from './OrnamentalDecor';
import GoldenAtmosphere from './GoldenAtmosphere';

export default function FamiliesSection({ data }) {
  return (
    <section
      id="families"
      className="families-section"
      aria-labelledby="families-title"
    >
      <img
        src="/images/families-courtyard.jpg"
        alt=""
        className="families-bg-art parallax-media"
        data-parallax="18"
      />

      <GoldenAtmosphere tone="gold" showBlossoms />

      <div className="families-content">
        <p className="eyebrow-brown" data-reveal="up">
          {data.eyebrow}
        </p>
        <h2
          id="families-title"
          className="section-title-dark"
          data-reveal="up"
          data-reveal-delay="1"
        >
          {data.title}
        </h2>
        <div data-reveal="scale" data-reveal-delay="2">
          <FiligreeDivider tone="gold" />
        </div>

        <p className="families-intro" data-reveal="up" data-reveal-delay="2">
          {data.intro}
        </p>

        <div className="family-block" data-reveal="up" data-reveal-delay="2">
          <p className="family-role">{data.groomLabel}</p>
          <h3 className="family-person">{data.groomFullName}</h3>
          <p className="family-relation">{data.groomRelation}</p>
          <p className="family-parents">{data.groomParents}</p>
          <p className="family-origin">{data.groomOrigin}</p>
        </div>

        <div
          className="family-and-divider"
          aria-hidden="true"
          data-reveal="scale"
          data-reveal-delay="3"
        >
          <span className="and-line" />
          <span className="and-word">{data.connector}</span>
          <span className="and-line" />
        </div>

        <div className="family-block" data-reveal="up" data-reveal-delay="3">
          <p className="family-role">{data.brideLabel}</p>
          <h3 className="family-person">{data.brideFullName}</h3>
          <p className="family-relation">{data.brideRelation}</p>
          <p className="family-parents">{data.brideParents}</p>
          <p className="family-origin">{data.brideOrigin}</p>
        </div>
      </div>

      <div data-reveal="scale" data-reveal-delay="2">
        <MandalaBridge />
      </div>
    </section>
  );
}
