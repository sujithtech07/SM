import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Pencil } from 'lucide-react';
import { loadWeddingData, saveWeddingData } from './data/weddingData';
import { ambientAudio } from './utils/ambientAudio';
import { useScrollEffects } from './hooks/useScrollEffects';
import PetalCanvas from './components/PetalCanvas';
import OpeningDoors from './components/OpeningDoors';
import HeroSection from './components/HeroSection';
import GratefulHeartsSection from './components/GratefulHeartsSection';
import FamiliesSection from './components/FamiliesSection';
import WeddingSection from './components/WeddingSection';
import ReceptionSection from './components/ReceptionSection';
import TravelSection from './components/TravelSection';
import ExploreCarousel from './components/ExploreCarousel';
import ThankYouSection from './components/ThankYouSection';
import EditModal from './components/EditModal';

export default function App() {
  const [data, setData] = useState(() => loadWeddingData());
  const [doorsOpened, setDoorsOpened] = useState(false);
  const [doorsDismissed, setDoorsDismissed] = useState(false);
  const [showerBurstCount, setShowerBurstCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  useScrollEffects(doorsOpened);

  useEffect(() => {
    ambientAudio.ensureAudio();
  }, []);

  useEffect(() => {
    saveWeddingData(data);
  }, [data]);

  const handleOpenInvitation = () => {
    setDoorsOpened(true);
    setShowerBurstCount((prev) => prev + 1);
    setIsPlaying(true);
    ambientAudio.start(() => setIsPlaying(false));
    window.setTimeout(() => {
      setDoorsDismissed(true);
    }, 1250);
  };

  const handleToggleAudio = () => {
    const playing = ambientAudio.toggleMute();
    setIsPlaying(playing);
  };

  return (
    <div className="viewport-stage">
      <div className={`phone-canvas ${!doorsOpened ? 'is-locked' : ''}`}>
        {/* Celebratory Flower Shower & Scroll-Reactive Petals */}
        <PetalCanvas active={doorsOpened} burstTrigger={showerBurstCount} />

        {/* Top-right floating music toggle (Mute / Unmute) */}
        {doorsOpened && (
          <button
            type="button"
            className={`floating-audio-btn ${isPlaying ? 'is-playing' : 'is-muted'}`}
            onClick={handleToggleAudio}
            aria-label={isPlaying ? 'Mute wedding music' : 'Unmute wedding music'}
            title={isPlaying ? 'Mute music' : 'Unmute music'}
          >
            {isPlaying ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
        )}

        {/* Unobtrusive bottom-right edit trigger */}
        {doorsOpened && (
          <button
            type="button"
            className="floating-edit-btn"
            onClick={() => setIsEditorOpen(true)}
            aria-label="Edit invitation details"
            title="Edit invitation details"
          >
            <Pencil size={13} />
          </button>
        )}

        {/* Section 1: Opening Invitation Doors */}
        {!doorsDismissed && (
          <OpeningDoors
            isOpened={doorsOpened}
            onOpen={handleOpenInvitation}
            data={data.opening}
            heroData={data.hero}
          />
        )}

        {/* Sections 2 - 10 */}
        <main className="invitation-scroll">
          <HeroSection data={data.hero} isEntered={doorsOpened} />
          <GratefulHeartsSection data={data.gratefulHearts} />
          <FamiliesSection data={data.families} />
          <WeddingSection data={data.wedding} />
          <ReceptionSection data={data.reception} />
          <TravelSection data={data.travel} />
          <ExploreCarousel data={data.explore} />
          <ThankYouSection
            data={data.thankYou}
            onOpenEditor={() => setIsEditorOpen(true)}
          />
        </main>
      </div>

      <EditModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        data={data}
        onChange={setData}
      />
    </div>
  );
}
