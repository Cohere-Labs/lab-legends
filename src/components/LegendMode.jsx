import React, { useState } from 'react';
import { cards } from '../data/cards';

const LegendMode = () => {
  const [selectedSlots, setSelectedSlots] = useState(Array(4).fill(null));
  const [activeSlot, setActiveSlot] = useState(null);
  const [showLibrary, setShowLibrary] = useState(false);

  const slotBackgrounds = [
    '/images/Slot1_Card.png',
    '/images/Slot2_Card.png',
    '/images/Slot3_Card.png',
    '/images/Slot4_Card.png'
  ];

  const slotTitles = [
    'Superpower',
    'Nemesis',
    'Potential',
    'Motivation'
  ];

  const handleSlotClick = (index) => {
    setActiveSlot(index);
    setShowLibrary(true);
  };

  const handleCardSelect = (card) => {
    if (activeSlot !== null) {
      const newSlots = [...selectedSlots];
      newSlots[activeSlot] = card;
      setSelectedSlots(newSlots);
      setShowLibrary(false);
      setActiveSlot(null);
    }
  };

  const handleRemoveCard = (index) => {
    const newSlots = [...selectedSlots];
    newSlots[index] = null;
    setSelectedSlots(newSlots);
  };

  const closeLibrary = () => {
    setShowLibrary(false);
    setActiveSlot(null);
  };

  return (
    <div className="legend-mode">
      <div className="legend-header">
        <h2></h2>
        <p></p>
      </div>

      <div className="legend-slots">
        {selectedSlots.map((card, index) => (
          <div key={index} className="legend-slot-container">
             <h3 className="slot-title">{slotTitles[index]}</h3>
            <div 
              className={`legend-slot ${card ? 'filled' : 'empty'} ${activeSlot === index ? 'active' : ''}`}
              onClick={() => handleSlotClick(index)}
              style={!card ? { 
                backgroundImage: `url(${slotBackgrounds[index]})`, 
                backgroundSize: 'cover', 
                backgroundPosition: 'center' 
              } : {}}
            >
              
              {card ? (
                <>
                  <img src={card.image} alt={card.name} />
                       
                  <button 
                    className="remove-card-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveCard(index);
                    }}
                  >
                  
                  </button>
                </>
              ) : (
                <div className="empty-slot-content">
                  <span className="slot-prompt">Click to add</span>
                </div>
              )}
              
            </div>
        
          </div>
        ))}
      </div>

      {showLibrary && (
        <div className="library-overlay" onClick={closeLibrary}>
          <div className="library-content" onClick={(e) => e.stopPropagation()}>
            <div className="library-header">
              <h3>Select a Card for Slot {activeSlot !== null ? activeSlot + 1 : ''}</h3>
              <button className="close-library-btn" onClick={closeLibrary}>×</button>
            </div>
            <div className="library-grid">
              {cards.map((card) => {
                const isAlreadySelected = selectedSlots.some(slot => slot?.id === card.id);
                return (
                  <div 
                    key={card.id}
                    className={`library-card ${isAlreadySelected ? 'disabled' : ''}`}
                    onClick={() => !isAlreadySelected && handleCardSelect(card)}
                  >
                    <img src={card.image} alt={card.name} />
                    {isAlreadySelected && <div className="card-selected-badge">✓</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LegendMode;
