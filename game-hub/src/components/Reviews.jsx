import { useState } from 'react';
import '../styles/reviews.css';

function Reviews({ reviews, onAddReview }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    game: '',
    customGame: '',
    rating: '',
    reviewer: '',
    text: '',
    recommend: ''
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.reviewer.trim()) {
      newErrors.reviewer = 'Reviewer name is required';
    } else if (formData.reviewer.trim().length < 3) {
      newErrors.reviewer = 'Reviewer name must be at least 3 characters';
    }

    const gameName = formData.game === 'Other' ? formData.customGame : formData.game;
    if (!gameName.trim()) {
      newErrors.game = 'Please select or enter a game';
    }

    if (!formData.rating) {
      newErrors.rating = 'Please select a rating';
    }

    if (!formData.text.trim()) {
      newErrors.text = 'Review text is required';
    } else if (formData.text.trim().length < 10) {
      newErrors.text = 'Review must be at least 10 characters';
    }

    if (!formData.recommend) {
      newErrors.recommend = 'Please indicate if you would recommend this game';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const gameName = formData.game === 'Other' ? formData.customGame : formData.game;
      const newReview = {
        game: gameName,
        rating: parseInt(formData.rating),
        reviewer: formData.reviewer,
        text: formData.text
      };
      
      onAddReview(newReview);
      
      setFormData({
        game: '',
        customGame: '',
        rating: '',
        reviewer: '',
        text: '',
        recommend: ''
      });
      setErrors({});
      setShowForm(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  return (
    <div className="reviews-page">
      <h2 className="page-title">Game Reviews</h2>

      <button 
        className="add-review-button"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? 'Cancel' : 'Write a Review'}
      </button>

      {showForm && (
        <section className="review-form-section">
          <h3 className="form-heading">Submit Your Review</h3>
          <form className="review-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="reviewer" className="form-label">
                Your Name:
              </label>
              <input
                type="text"
                id="reviewer"
                name="reviewer"
                value={formData.reviewer}
                onChange={handleChange}
                className={`form-input ${errors.reviewer ? 'input-error' : ''}`}
              />
              {errors.reviewer && (
                <span className="error-message" role="alert">{errors.reviewer}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="game" className="form-label">
                Game:
              </label>
              <select
                id="game"
                name="game"
                value={formData.game}
                onChange={handleChange}
                className={`form-input ${errors.game ? 'input-error' : ''}`}
              >
                <option value="">Select a game</option>
                <option value="Cyber Legends">Cyber Legends</option>
                <option value="Fantasy Quest Online">Fantasy Quest Online</option>
                <option value="Space Warriors">Space Warriors</option>
                <option value="Other">Other</option>
              </select>
              {errors.game && (
                <span className="error-message" role="alert">{errors.game}</span>
              )}
            </div>

            {formData.game === 'Other' && (
              <div className="form-group">
                <label htmlFor="customGame" className="form-label">
                  Enter Game Name:
                </label>
                <input
                  type="text"
                  id="customGame"
                  name="customGame"
                  value={formData.customGame}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter the game name"
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="rating" className="form-label">
                Rating:
              </label>
              <select
                id="rating"
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                className={`form-input ${errors.rating ? 'input-error' : ''}`}
              >
                <option value="">Select rating</option>
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Good</option>
                <option value="3">3 - Average</option>
                <option value="2">2 - Below Average</option>
                <option value="1">1 - Poor</option>
              </select>
              {errors.rating && (
                <span className="error-message" role="alert">{errors.rating}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="text" className="form-label">
                Your Review:
              </label>
              <textarea
                id="text"
                name="text"
                value={formData.text}
                onChange={handleChange}
                className={`form-input form-textarea ${errors.text ? 'input-error' : ''}`}
                rows="5"
              />
              {errors.text && (
                <span className="error-message" role="alert">{errors.text}</span>
              )}
            </div>

            <fieldset className="form-group">
              <legend className="form-label">Would you recommend this game?</legend>
              <div className="radio-group">
                <label className="radio-label">
                  <input
                    type="radio"
                    name="recommend"
                    value="yes"
                    checked={formData.recommend === 'yes'}
                    onChange={handleChange}
                  />
                  Yes
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    name="recommend"
                    value="no"
                    checked={formData.recommend === 'no'}
                    onChange={handleChange}
                  />
                  No
                </label>
              </div>
              {errors.recommend && (
                <span className="error-message" role="alert">{errors.recommend}</span>
              )}
            </fieldset>

            <button type="submit" className="submit-button">
              Submit Review
            </button>
          </form>
        </section>
      )}

      <section className="reviews-list">
        <h3 className="section-heading">Latest Reviews</h3>
        {reviews.map(review => (
          <article key={review.id} className="review-card">
            <div className="review-header">
              <h4 className="review-game">{review.game}</h4>
              <span className="review-rating" aria-label={`Rating: ${review.rating} out of 5 stars`}>
                {'⭐'.repeat(review.rating)}
              </span>
            </div>
            <p className="review-text">{review.text}</p>
            <p className="review-author">- {review.reviewer}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Reviews;