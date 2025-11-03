import React, { useState } from 'react';

const CardLibrary = ({ cards, selectedSlots, onCardClick }) => {
  const [loadedImages, setLoadedImages] = useState({});

  const handleImageLoad = (cardId) => {
    setLoadedImages(prev => ({ ...prev, [cardId]: true }));
  };

  const isCardSelected = (cardId) => {
    return Object.values(selectedSlots).some(slot => slot?.id === cardId);
  };

  return (
    <div className="card-library-container">
      <h3 className="library-title">Card Library</h3>
      <div className="card-library">
        {cards.map((card) => {
          const selected = isCardSelected(card.id);
          return (
            <div 
              key={card.id} 
              className={`library-card-wrapper ${selected ? 'dimmed' : ''}`}
              onClick={() => !selected && onCardClick(card)}
              style={{ cursor: selected ? 'not-allowed' : 'pointer' }}
            >
              <div className="library-card">
                <img 
                  src={card.image} 
                  alt={card.name}
                  className={loadedImages[card.id] ? 'loaded' : ''}
                  onLoad={() => handleImageLoad(card.id)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CardLibrary;
