import { useState, useEffect } from 'react';
import '../styles/carousel.css';

function Carousel({ items }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance carousel
  useEffect(() => {
    if (isPaused || items.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, items.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      goToPrevious();
    } else if (e.key === 'ArrowRight') {
      goToNext();
    }
  };

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div 
      className="carousel-container"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Featured games carousel"
      aria-live="polite"
    >
      <div className="carousel-slide">
        <img 
          src={items[currentIndex].image}
          alt={items[currentIndex].alt}
          className="carousel-image"
        />
        <div className="carousel-content">
          <h3 className="carousel-title">{items[currentIndex].title}</h3>
          <p className="carousel-description">{items[currentIndex].description}</p>
        </div>
      </div>

      <button 
        className="carousel-button carousel-button-prev"
        onClick={goToPrevious}
        aria-label="Previous slide"
      >
        ‹
      </button>

      <button 
        className="carousel-button carousel-button-next"
        onClick={goToNext}
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="carousel-indicators">
        {items.map((_, index) => (
          <button
            key={index}
            className={`carousel-indicator ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentIndex ? 'true' : 'false'}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;