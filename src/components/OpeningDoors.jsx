import React from 'react';
import {
  CarvedMaroonDoorHalf,
  GarlandToran,
  TemplePillar,
} from './OrnamentalDecor';

export default function OpeningDoors({ isOpened, onOpen, data, heroData }) {
  return (
    <div
      className={`doors-overlay ${isOpened ? 'is-opened' : ''}`}
      aria-hidden={isOpened}
    >
      {/* Left & Right Carved Maroon Door Panels */}
      <div className="door-half door-half--left">
        <CarvedMaroonDoorHalf side="left" />
      </div>
      <div className="door-half door-half--right">
        <CarvedMaroonDoorHalf side="right" />
      </div>

      {/* Persistent Outer Temple Pillars & Toran */}
      <TemplePillar side="left" showLamp />
      <TemplePillar side="right" showLamp />
      <GarlandToran variant="gold-jasmine" />

      {/* Center Interactive Invitation Seal */}
      <div className="door-center-cta">
        <button
          type="button"
          className="door-open-btn"
          onClick={onOpen}
          tabIndex={isOpened ? -1 : 0}
          aria-label={`Open wedding invitation for ${heroData.groomName} and ${heroData.brideName}`}
        >
          <span className="door-seal-blessing">{data.blessingText}</span>
          <span className="door-seal-names">
            {heroData.groomName} &amp; {heroData.brideName}
          </span>
          <span className="door-seal-divider" aria-hidden="true" />
          <span className="door-seal-prompt">{data.tapPrompt}</span>
        </button>
      </div>
    </div>
  );
}
