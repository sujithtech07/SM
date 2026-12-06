import React, { useEffect, useRef, useState } from 'react';
import { X, RotateCcw, Check, Download, Upload } from 'lucide-react';
import { DEFAULT_WEDDING_DATA } from '../data/weddingData';

/**
 * Accessible native <dialog> customization modal so all invitation sections
 * (names, date, countdown, letter, families, ceremonies, reception, travel,
 * transportation, places to explore, and thank you note) can be edited live.
 */
export default function EditModal({ isOpen, onClose, data, onChange }) {
  const dialogRef = useRef(null);
  const [draft, setDraft] = useState(data);
  const [activeTab, setActiveTab] = useState('couple');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(data);
  }, [data, isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleClose = () => {
    onClose();
  };

  const updateField = (section, key, value) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    onChange(draft);
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 450);
  };

  const handleReset = () => {
    setDraft(DEFAULT_WEDDING_DATA);
    onChange(DEFAULT_WEDDING_DATA);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sajai-mythili-wedding-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        setDraft(parsed);
        onChange(parsed);
      } catch {
        // ignore invalid json
      }
    };
    reader.readAsText(file);
  };

  const tabs = [
    { id: 'couple', label: 'Couple & Countdown' },
    { id: 'letter', label: 'Grateful Hearts' },
    { id: 'families', label: 'Our Families' },
    { id: 'wedding', label: 'The Wedding' },
    { id: 'reception', label: 'The Reception' },
    { id: 'travel', label: 'Travel & Transit' },
    { id: 'explore', label: 'Explore & Footer' },
  ];

  return (
    <dialog
      ref={dialogRef}
      className="edit-dialog"
      aria-labelledby="edit-dialog-title"
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          handleClose();
        }
      }}
    >
      <div className="edit-dialog-shell">
        <header className="edit-dialog-header">
          <div>
            <p className="edit-eyebrow">INVITATION STUDIO</p>
            <h1 id="edit-dialog-title" className="edit-title">
              Customize Wedding Details
            </h1>
          </div>
          <button
            type="button"
            className="edit-close-btn"
            onClick={handleClose}
            aria-label="Close customization dialog"
          >
            <X size={18} />
          </button>
        </header>

        <nav className="edit-tabs" aria-label="Invitation sections">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`edit-tab ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <form className="edit-form" onSubmit={handleSave}>
          <div className="edit-body">
            {activeTab === 'couple' && (
              <div className="edit-grid">
                <Field
                  label="Opening Prompt"
                  value={draft.opening.tapPrompt}
                  onChange={(v) => updateField('opening', 'tapPrompt', v)}
                />
                <Field
                  label="Groom Name"
                  value={draft.hero.groomName}
                  onChange={(v) => updateField('hero', 'groomName', v)}
                />
                <Field
                  label="Connector Word"
                  value={draft.hero.connector}
                  onChange={(v) => updateField('hero', 'connector', v)}
                />
                <Field
                  label="Bride Name"
                  value={draft.hero.brideName}
                  onChange={(v) => updateField('hero', 'brideName', v)}
                />
                <Field
                  label="Love Story Heading"
                  value={draft.hero.loveStoryHeading || 'Our Love Story Began ❤️'}
                  onChange={(v) => updateField('hero', 'loveStoryHeading', v)}
                />
                <Field
                  label="Love Story Start (ISO Date-Time)"
                  value={draft.hero.loveStoryStartISO || '2017-06-08T00:00:00+05:30'}
                  onChange={(v) => updateField('hero', 'loveStoryStartISO', v)}
                  hint="Example: 2017-06-08T00:00:00+05:30"
                />
                <Field
                  label="Hero Quote"
                  textarea
                  value={draft.hero.quote}
                  onChange={(v) => updateField('hero', 'quote', v)}
                />
              </div>
            )}

            {activeTab === 'letter' && (
              <div className="edit-grid">
                <Field
                  label="Section Eyebrow"
                  value={draft.gratefulHearts.eyebrow}
                  onChange={(v) => updateField('gratefulHearts', 'eyebrow', v)}
                />
                <Field
                  label="Section Title"
                  value={draft.gratefulHearts.title}
                  onChange={(v) => updateField('gratefulHearts', 'title', v)}
                />
                <Field
                  label="Envelope Word"
                  value={draft.gratefulHearts.envelopeScript}
                  onChange={(v) => updateField('gratefulHearts', 'envelopeScript', v)}
                />
                <Field
                  label="Envelope Subtext"
                  value={draft.gratefulHearts.envelopeSubtext}
                  onChange={(v) => updateField('gratefulHearts', 'envelopeSubtext', v)}
                />
                <Field
                  label="Letter Eyebrow"
                  value={draft.gratefulHearts.letterEyebrow}
                  onChange={(v) => updateField('gratefulHearts', 'letterEyebrow', v)}
                />
                <Field
                  label="Letter Message"
                  textarea
                  value={draft.gratefulHearts.letterBody}
                  onChange={(v) => updateField('gratefulHearts', 'letterBody', v)}
                />
                <Field
                  label="Letter Signature"
                  value={draft.gratefulHearts.letterSignature}
                  onChange={(v) => updateField('gratefulHearts', 'letterSignature', v)}
                />
              </div>
            )}

            {activeTab === 'families' && (
              <div className="edit-grid">
                <Field
                  label="Intro Line"
                  value={draft.families.intro}
                  onChange={(v) => updateField('families', 'intro', v)}
                />
                <Field
                  label="Groom Full Name"
                  value={draft.families.groomFullName}
                  onChange={(v) => updateField('families', 'groomFullName', v)}
                />
                <Field
                  label="Groom Parents"
                  value={draft.families.groomParents}
                  onChange={(v) => updateField('families', 'groomParents', v)}
                />
                <Field
                  label="Groom Hometown"
                  value={draft.families.groomOrigin}
                  onChange={(v) => updateField('families', 'groomOrigin', v)}
                />
                <Field
                  label="Bride Full Name"
                  value={draft.families.brideFullName}
                  onChange={(v) => updateField('families', 'brideFullName', v)}
                />
                <Field
                  label="Bride Parents"
                  value={draft.families.brideParents}
                  onChange={(v) => updateField('families', 'brideParents', v)}
                />
                <Field
                  label="Bride Hometown"
                  value={draft.families.brideOrigin}
                  onChange={(v) => updateField('families', 'brideOrigin', v)}
                />
              </div>
            )}

            {activeTab === 'wedding' && (
              <div className="edit-grid">
                <Field
                  label="Wedding Location Heading"
                  value={draft.wedding.locationName}
                  onChange={(v) => updateField('wedding', 'locationName', v)}
                />
                <Field
                  label="Venue Name"
                  value={draft.wedding.venueName}
                  onChange={(v) => updateField('wedding', 'venueName', v)}
                />
                <Field
                  label="Venue Address"
                  value={draft.wedding.venueAddress}
                  onChange={(v) => updateField('wedding', 'venueAddress', v)}
                />
                <Field
                  label="Google Maps Directions URL"
                  value={draft.wedding.mapsUrl}
                  onChange={(v) => updateField('wedding', 'mapsUrl', v)}
                />
                {draft.wedding.days.map((day, dIdx) => (
                  <div key={dIdx} className="edit-subgroup">
                    <p className="edit-subgroup-title">
                      Day {dIdx + 1}: {day.dayNum} {day.month} ({day.weekday})
                    </p>
                    <div className="edit-row-3">
                      <Field
                        label="Day"
                        value={day.dayNum}
                        onChange={(v) => {
                          const days = structuredClone(draft.wedding.days);
                          days[dIdx].dayNum = v;
                          updateField('wedding', 'days', days);
                        }}
                      />
                      <Field
                        label="Month"
                        value={day.month}
                        onChange={(v) => {
                          const days = structuredClone(draft.wedding.days);
                          days[dIdx].month = v;
                          updateField('wedding', 'days', days);
                        }}
                      />
                      <Field
                        label="Weekday"
                        value={day.weekday}
                        onChange={(v) => {
                          const days = structuredClone(draft.wedding.days);
                          days[dIdx].weekday = v;
                          updateField('wedding', 'days', days);
                        }}
                      />
                    </div>
                    {day.events.map((ev, eIdx) => (
                      <div key={eIdx} className="edit-row-2">
                        <Field
                          label={`Event ${eIdx + 1} Title`}
                          value={ev.title}
                          onChange={(v) => {
                            const days = structuredClone(draft.wedding.days);
                            days[dIdx].events[eIdx].title = v;
                            updateField('wedding', 'days', days);
                          }}
                        />
                        <Field
                          label={`Event ${eIdx + 1} Time`}
                          value={ev.time}
                          onChange={(v) => {
                            const days = structuredClone(draft.wedding.days);
                            days[dIdx].events[eIdx].time = v;
                            updateField('wedding', 'days', days);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reception' && (
              <div className="edit-grid">
                <Field
                  label="Reception Subtitle"
                  textarea
                  value={draft.reception.subtitle}
                  onChange={(v) => updateField('reception', 'subtitle', v)}
                />
                <Field
                  label="City Name"
                  value={draft.reception.locationName}
                  onChange={(v) => updateField('reception', 'locationName', v)}
                />
                <div className="edit-row-3">
                  <Field
                    label="Day"
                    value={draft.reception.dayNum}
                    onChange={(v) => updateField('reception', 'dayNum', v)}
                  />
                  <Field
                    label="Month"
                    value={draft.reception.month}
                    onChange={(v) => updateField('reception', 'month', v)}
                  />
                  <Field
                    label="Weekday"
                    value={draft.reception.weekday}
                    onChange={(v) => updateField('reception', 'weekday', v)}
                  />
                </div>
                <Field
                  label="Event Title"
                  value={draft.reception.eventTitle}
                  onChange={(v) => updateField('reception', 'eventTitle', v)}
                />
                <Field
                  label="Event Time"
                  value={draft.reception.eventTime}
                  onChange={(v) => updateField('reception', 'eventTime', v)}
                />
                <Field
                  label="Reception Venue Name"
                  value={draft.reception.venueName}
                  onChange={(v) => updateField('reception', 'venueName', v)}
                />
                <Field
                  label="Reception Venue Address"
                  value={draft.reception.venueAddress}
                  onChange={(v) => updateField('reception', 'venueAddress', v)}
                />
                <Field
                  label="Directions URL"
                  value={draft.reception.mapsUrl}
                  onChange={(v) => updateField('reception', 'mapsUrl', v)}
                />
              </div>
            )}

            {activeTab === 'travel' && (
              <div className="edit-grid">
                <Field
                  label="Destination Name"
                  value={draft.travel.destination}
                  onChange={(v) => updateField('travel', 'destination', v)}
                />
                <Field
                  label="Guest Guide Subtitle"
                  textarea
                  value={draft.travel.guideSubtitle}
                  onChange={(v) => updateField('travel', 'guideSubtitle', v)}
                />
                <div className="edit-subgroup">
                  <p className="edit-subgroup-title">Nearby Major Stations</p>
                  {draft.travel.stations.map((st, idx) => (
                    <div key={idx} className="edit-row-2">
                      <Field
                        label={`Station ${idx + 1}`}
                        value={st.name}
                        onChange={(v) => {
                          const stations = structuredClone(draft.travel.stations);
                          stations[idx].name = v;
                          updateField('travel', 'stations', stations);
                        }}
                      />
                      <Field
                        label="Distance"
                        value={st.distance}
                        onChange={(v) => {
                          const stations = structuredClone(draft.travel.stations);
                          stations[idx].distance = v;
                          updateField('travel', 'stations', stations);
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div className="edit-subgroup">
                  <p className="edit-subgroup-title">Train &amp; Transit Routes</p>
                  {draft.travel.trainRoutes.map((route, idx) => (
                    <div key={idx} className="edit-row-2">
                      <Field
                        label="Origin City"
                        value={route.from}
                        onChange={(v) => {
                          const routes = structuredClone(draft.travel.trainRoutes);
                          routes[idx].from = v;
                          updateField('travel', 'trainRoutes', routes);
                        }}
                      />
                      <Field
                        label="Trains (one per line)"
                        textarea
                        value={route.options.join('\n')}
                        onChange={(v) => {
                          const routes = structuredClone(draft.travel.trainRoutes);
                          routes[idx].options = v.split('\n').filter((s) => s.trim() !== '');
                          updateField('travel', 'trainRoutes', routes);
                        }}
                      />
                    </div>
                  ))}
                </div>
                <Field
                  label="Help Note"
                  textarea
                  value={draft.travel.helpText}
                  onChange={(v) => updateField('travel', 'helpText', v)}
                />
                <Field
                  label="Travel Desk Contact"
                  value={draft.travel.helpContact}
                  onChange={(v) => updateField('travel', 'helpContact', v)}
                />
              </div>
            )}

            {activeTab === 'explore' && (
              <div className="edit-grid">
                {draft.explore.places.map((place, idx) => (
                  <div key={place.id} className="edit-subgroup">
                    <p className="edit-subgroup-title">Card {idx + 1}: {place.title}</p>
                    <Field
                      label="Eyebrow"
                      value={place.eyebrow}
                      onChange={(v) => {
                        const places = structuredClone(draft.explore.places);
                        places[idx].eyebrow = v;
                        updateField('explore', 'places', places);
                      }}
                    />
                    <Field
                      label="Title"
                      value={place.title}
                      onChange={(v) => {
                        const places = structuredClone(draft.explore.places);
                        places[idx].title = v;
                        updateField('explore', 'places', places);
                      }}
                    />
                    <Field
                      label="Description"
                      textarea
                      value={place.description}
                      onChange={(v) => {
                        const places = structuredClone(draft.explore.places);
                        places[idx].description = v;
                        updateField('explore', 'places', places);
                      }}
                    />
                    <Field
                      label="Highlights (comma-separated)"
                      value={place.spots.join(', ')}
                      onChange={(v) => {
                        const places = structuredClone(draft.explore.places);
                        places[idx].spots = v
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean);
                        updateField('explore', 'places', places);
                      }}
                    />
                  </div>
                ))}
                <Field
                  label="Thank You Message"
                  textarea
                  value={draft.thankYou.message}
                  onChange={(v) => updateField('thankYou', 'message', v)}
                />
                <Field
                  label="Thank You Signature"
                  value={draft.thankYou.signature}
                  onChange={(v) => updateField('thankYou', 'signature', v)}
                />
              </div>
            )}
          </div>

          <footer className="edit-footer">
            <div className="edit-footer-left">
              <button
                type="button"
                className="edit-btn-secondary"
                onClick={handleReset}
                title="Reset all details to defaults"
              >
                <RotateCcw size={14} /> Reset
              </button>
              <button
                type="button"
                className="edit-btn-secondary"
                onClick={handleExport}
                title="Download JSON backup"
              >
                <Download size={14} /> Export
              </button>
              <label className="edit-btn-secondary edit-import-label">
                <Upload size={14} /> Import
                <input
                  type="file"
                  accept="application/json"
                  hidden
                  onChange={handleImport}
                />
              </label>
            </div>
            <button type="submit" className="edit-btn-primary">
              <Check size={15} /> {savedNotice ? 'Saved!' : 'Save Changes'}
            </button>
          </footer>
        </form>
      </div>
    </dialog>
  );
}

function Field({ label, value, onChange, textarea = false, hint }) {
  return (
    <label className="edit-field">
      <span className="edit-field-label">{label}</span>
      {textarea ? (
        <textarea
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="edit-input"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="edit-input"
        />
      )}
      {hint && <span className="edit-field-hint">{hint}</span>}
    </label>
  );
}
