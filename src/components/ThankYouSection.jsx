import React from 'react';
import { Heart, Pencil } from 'lucide-react';
import GoldenAtmosphere from './GoldenAtmosphere';

export default function ThankYouSection({ data, onOpenEditor }) {
  return (
    <footer
      id="thank-you"
      className="thankyou-section"
      aria-labelledby="thankyou-title"
    >
      <GoldenAtmosphere tone="gold" showBlossoms />

      <div className="thankyou-inner">
        <span className="thankyou-heart" aria-hidden="true" data-reveal="scale">
          <Heart size={18} fill="#B88844" color="#B88844" />
        </span>

        <p className="eyebrow-brown" data-reveal="up" data-reveal-delay="1">
          {data.eyebrow}
        </p>
        <h2
          id="thankyou-title"
          className="thankyou-title"
          data-reveal="up"
          data-reveal-delay="1"
        >
          {data.title}
        </h2>

        <p className="thankyou-message" data-reveal="up" data-reveal-delay="2">
          {data.message}
        </p>
        <p className="thankyou-signature" data-reveal="up" data-reveal-delay="2">
          {data.signature}
        </p>

        <div className="thankyou-pill" data-reveal="scale" data-reveal-delay="3">
          {data.pillText}
        </div>

        <div className="thankyou-footer-meta" data-reveal="up" data-reveal-delay="3">
          <p className="thankyou-credit">{data.footerCredit}</p>
          <button
            type="button"
            className="thankyou-edit-btn"
            onClick={onOpenEditor}
          >
            <Pencil size={12} aria-hidden="true" />
            <span>EDIT INVITATION DETAILS</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
