import React, { useState } from 'react';
import LegendSlots from './LegendSlots';
import CardLibrary from './CardLibrary';
import SelectionModal from './SelectionModal';
import { cards } from '../data/cards';

const BuildLegend = () => {
  const [selectedSlots, setSelectedSlots] = useState({
    slot1: null, // This is my superpower
    slot2: null, // This haunts my dreams
    slot3: null, // This is how I level up
    slot4: null  // This is why I persist
  });
  const [showLibrary, setShowLibrary] = useState(false);
  const [activeSlot, setActiveSlot] = useState(null);
  const [modalCard, setModalCard] = useState(null);

  const slotQuestions = {
    slot1: "This is my superpower",
    slot2: "This haunts my dreams",
    slot3: "This is how I level up",
    slot4: "This is why I persist"
  };

  const handleSlotClick = (slotKey) => {
    // Only open library if slot is empty
    if (!selectedSlots[slotKey]) {
      setActiveSlot(slotKey);
      setShowLibrary(true);
    }
  };

  const handleCardClick = (card) => {
    // Check if card is already selected
    const isSelected = Object.values(selectedSlots).some(slot => slot?.id === card.id);
    if (isSelected) return;
    
    setModalCard(card);
  };

  const handleAddCard = () => {
    if (modalCard && activeSlot) {
      setSelectedSlots(prev => ({
        ...prev,
        [activeSlot]: modalCard
      }));
      setModalCard(null);
      setShowLibrary(false);
      setActiveSlot(null);
    }
  };

  const handleKeepSearching = () => {
    setModalCard(null);
  };

  const handleCloseLibrary = () => {
    setShowLibrary(false);
    setModalCard(null);
    setActiveSlot(null);
  };

  const handleRemoveCard = (slotKey) => {
    setSelectedSlots(prev => ({
      ...prev,
      [slotKey]: null
    }));
  };

  const allSlotsFilled = Object.values(selectedSlots).every(slot => slot !== null);

  return (
    <div className="build-legend">
      <h2 className="legend-title">My Legend</h2>
      
      <LegendSlots 
        selectedSlots={selectedSlots}
        slotQuestions={slotQuestions}
        onSlotClick={handleSlotClick}
        onRemoveCard={handleRemoveCard}
        allSlotsFilled={allSlotsFilled}
      />

      {showLibrary && (
        <CardLibrary 
          cards={cards}
          selectedSlots={selectedSlots}
          onCardClick={handleCardClick}
          onClose={handleCloseLibrary}
        />
      )}

      {modalCard && (
        <SelectionModal
          card={modalCard}
          onAddCard={handleAddCard}
          onKeepSearching={handleKeepSearching}
          onClose={() => setModalCard(null)}
        />
      )}
    </div>
  );
};

export default BuildLegend;
