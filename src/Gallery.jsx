import React, { useState } from 'react';
import CardGrid from './CardGrid';
import CardModal from './CardModal';
import { cards } from './data/cards';

const Gallery = ({ isExpanded, setIsExpanded }) => {
  const [selectedCard, setSelectedCard] = useState(null);

  const handleCardClick = (card) => {
    setSelectedCard(card);
    setIsExpanded(true); // Expand view when clicking a card
  };

  const handleCloseModal = () => {
    setSelectedCard(null);
  };

  const handlePrevious = () => {
    if (!selectedCard) return;
    const currentIndex = cards.findIndex(c => c.id === selectedCard.id);
    const previousIndex = currentIndex === 0 ? cards.length - 1 : currentIndex - 1;
    setSelectedCard(cards[previousIndex]);
  };

  const handleNext = () => {
    if (!selectedCard) return;
    const currentIndex = cards.findIndex(c => c.id === selectedCard.id);
    const nextIndex = currentIndex === cards.length - 1 ? 0 : currentIndex + 1;
    setSelectedCard(cards[nextIndex]);
  };

  return (
    <div className="gallery">
      <CardGrid 
        cards={cards} 
        onCardClick={handleCardClick}
        isExpanded={isExpanded}
      />
      {selectedCard && (
        <CardModal
          card={selectedCard}
          onClose={handleCloseModal}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      )}
    </div>
  );
};

export default Gallery;
