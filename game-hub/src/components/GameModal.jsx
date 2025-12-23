import { useEffect, useRef, useState } from 'react';
import '../styles/modal.css';

function GameModal({ game, isOpen, onClose }) {
  const dialogRef = useRef(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [userRating, setUserRating] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [isOpen]);

  const handleClose = () => {
    onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      handleClose();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would save to a backend
    alert(`Added ${game?.title} to favorites with rating: ${userRating}`);
    handleClose();
  };

  if (!game) return null;

  return (
    <dialog 
      ref={dialogRef}
      className="game-modal"
      onClick={handleBackdropClick}
      onCancel={handleClose}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <div className="modal-content">
        <button 
          className="modal-close"
          onClick={handleClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        <div className="modal-header">
          <img 
            src={game.image}
            alt={`${game.title} cover`}
            className="modal-image"
          />
          <div className="modal-header-text">
            <h2 id="modal-title" className="modal-title">{game.title}</h2>
            <p className="modal-genre">{game.genre}</p>
            <p className="modal-rating" aria-label={`Rating: ${game.rating} out of 5 stars`}>
              ⭐ {game.rating}
            </p>
          </div>
        </div>

        <div className="modal-body">
          <p id="modal-description" className="modal-description">
            {game.description || `Experience the thrilling world of ${game.title}. This ${game.genre} game offers exciting gameplay and stunning visuals that will keep you engaged for hours.`}
          </p>

          <div className="modal-info">
            <div className="modal-info-item">
              <span className="modal-label">Platform:</span>
              <span className="modal-value">{game.platform}</span>
            </div>
            <div className="modal-info-item">
              <span className="modal-label">Genre:</span>
              <span className="modal-value">{game.genre}</span>
            </div>
            <div className="modal-info-item">
              <span className="modal-label">Rating:</span>
              <span className="modal-value">{game.rating} / 5.0</span>
            </div>
          </div>

          <form className="modal-form" onSubmit={handleSubmit}>
            <h3 className="modal-form-title">Add to Your Collection</h3>
            
            <div className="modal-form-group">
              <label className="modal-checkbox-label">
                <input 
                  type="checkbox"
                  checked={isFavorite}
                  onChange={(e) => setIsFavorite(e.target.checked)}
                  className="modal-checkbox"
                />
                Add to Favorites
              </label>
            </div>

            <div className="modal-form-group">
              <label htmlFor="user-rating" className="modal-form-label">
                Your Rating:
              </label>
              <select
                id="user-rating"
                value={userRating}
                onChange={(e) => setUserRating(e.target.value)}
                className="modal-form-select"
                required
              >
                <option value="">Select rating</option>
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Good</option>
                <option value="3">3 - Average</option>
                <option value="2">2 - Below Average</option>
                <option value="1">1 - Poor</option>
              </select>
            </div>

            <div className="modal-form-actions">
              <button type="submit" className="modal-submit-button">
                Save to Collection
              </button>
              <button 
                type="button" 
                className="modal-cancel-button"
                onClick={handleClose}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </dialog>
  );
}

export default GameModal;