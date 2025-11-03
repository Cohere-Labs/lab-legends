import React from 'react';

const SelectionModal = ({ card, selectedSlots, slotQuestions, onSlotSelect, onClose }) => {
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const isSlotFilled = (slotKey) => {
    return selectedSlots[slotKey] !== null;
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="selection-modal-content">
        <div className="selection-modal-card">
          <img src={card.image} alt={card.name} />
        </div>
        
        <div className="selection-modal-text">
          <h3>Select a slot for this card:</h3>
        </div>

        <div className="slot-buttons">
          {Object.entries(slotQuestions).map(([slotKey, question]) => {
            const filled = isSlotFilled(slotKey);
            return (
              <button
                key={slotKey}
                className={`slot-button ${filled ? 'disabled' : ''}`}
                onClick={() => !filled && onSlotSelect(slotKey)}
                disabled={filled}
              >
                {question}
                {filled && <span className="filled-indicator"> (Filled)</span>}
              </button>
            );
          })}
        </div>

        <button className="modal-button cancel-button" onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default SelectionModal;
