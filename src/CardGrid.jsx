import React, { useState, useEffect } from 'react';

const CardGrid = ({ cards, onCardClick, isExpanded }) => {
  const [loadedImages, setLoadedImages] = useState({});

  const handleImageLoad = (cardId) => {
    setLoadedImages(prev => ({ ...prev, [cardId]: true }));
  };

  useEffect(() => {
    // Only run on touch devices
    const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (!isTouchDevice) return;

    // Intersection Observer to detect when cards scroll into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
          }
        });
      },
      {
        threshold: 0.8, // Trigger when 80% of card is visible
        rootMargin: '0px'
      }
    );

    // Small delay to ensure DOM is ready
    setTimeout(() => {
      // Observe all cards
      const cardElements = document.querySelectorAll('.card');
      cardElements.forEach((card) => observer.observe(card));
    }, 100);

    return () => observer.disconnect();
  }, [cards]);

  return (
    <div className={`card-grid ${isExpanded ? 'expanded' : ''}`}>
      {cards.map((card) => (
        <div key={card.id} className="card-wrapper">
          <div 
            className={`card ${!loadedImages[card.id] ? 'loading' : ''}`}
            onClick={() => onCardClick(card)}
          >
            <img 
              src={card.image} 
              alt={card.name}
              className={loadedImages[card.id] ? 'loaded' : ''}
              onLoad={() => handleImageLoad(card.id)}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardGrid;
