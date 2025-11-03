import React, { useState } from 'react';

const CardModal = ({ card, onClose, onPrevious, onNext }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft') onPrevious();
    if (e.key === 'ArrowRight') onNext();
  };

  React.useEffect(() => {
    setImageLoaded(false);
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [card.id]);

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <div className={`modal-card ${!imageLoaded ? 'loading' : ''}`}>
          <img 
            src={card.image} 
            alt={card.name}
            className={imageLoaded ? 'loaded' : ''}
            onLoad={() => setImageLoaded(true)}
            style={{ borderRadius: '5px' }}
          />
        </div>
        <div className="modal-controls">
          <div className="modal-nav">
            <button className="modal-button" onClick={onPrevious}>
              ←
            </button>
            <button className="modal-button" onClick={onNext}>
              →
            </button>
          </div>
          <button className="modal-button" onClick={onClose}>
            Exit
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardModal;
