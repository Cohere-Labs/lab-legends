import React, { useRef } from 'react';
import { toPng } from 'html-to-image';

const LegendSlots = ({ selectedSlots, slotQuestions, onSlotClick, onRemoveCard, allSlotsFilled }) => {
  const captureRef = useRef(null);

  const handleCapture = async () => {
    if (captureRef.current) {
      try {
        const dataUrl = await toPng(captureRef.current, {
          quality: 1.0,
          pixelRatio: 2
        });
        
        const link = document.createElement('a');
        link.download = 'my-legend.png';
        link.href = dataUrl;
        link.click();
      } catch (err) {
        console.error('Failed to capture image:', err);
      }
    }
  };

  return (
    <div className="legend-slots-container">
      <div className="legend-slots-grid" ref={captureRef}>
        {Object.entries(slotQuestions).map(([slotKey, question]) => {
          const slotCard = selectedSlots[slotKey];
          
          return (
            <div 
              key={slotKey} 
              className="legend-slot"
              onClick={() => !slotCard && onSlotClick(slotKey)}
            >
              <div className="slot-question">{question}</div>
              <div className="slot-content">
                {slotCard ? (
                  <div className="slot-card-wrapper">
                    <img 
                      src={slotCard.image} 
                      alt={slotCard.name}
                      className="slot-card-image"
                    />
                    <button 
                      className="remove-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveCard(slotKey);
                      }}
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <div className="slot-empty">
                    <span className="slot-empty-text">Click to select card</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {allSlotsFilled && (
        <button className="capture-button" onClick={handleCapture}>
          Capture My Legend
        </button>
      )}
    </div>
  );
};

export default LegendSlots;
