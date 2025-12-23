import Carousel from './Carousel';
import '../styles/home.css';

function Home({ onGameClick }) {
  const carouselItems = [
    {
      image: '/images/featured-1.jpg',
      alt: 'Cyber Legends game screenshot',
      title: 'Cyber Legends',
      description: 'Explore a futuristic world filled with cybernetic enhancements and epic battles.'
    },
    {
      image: '/images/featured-2.jpg',
      alt: 'Fantasy Quest Online game screenshot',
      title: 'Fantasy Quest Online',
      description: 'Join thousands of players in this massive online fantasy adventure.'
    },
    {
      image: '/images/featured-3.jpg',
      alt: 'Space Warriors game screenshot',
      title: 'Space Warriors',
      description: 'Command your fleet and conquer the galaxy in this strategic space opera.'
    }
  ];

  const featuredGames = [
    {
      id: 1,
      title: 'Cyber Legends',
      genre: 'Action RPG',
      platform: 'PC',
      rating: 4.8,
      description: 'Explore a futuristic world filled with cybernetic enhancements and epic battles.',
      image: '/images/featured-1.jpg'
    },
    {
      id: 2,
      title: 'Fantasy Quest Online',
      genre: 'MMORPG',
      platform: 'Console',
      rating: 4.6,
      description: 'Join thousands of players in this massive online fantasy adventure.',
      image: '/images/featured-2.jpg'
    },
    {
      id: 3,
      title: 'Space Warriors',
      genre: 'Strategy',
      platform: 'PC',
      rating: 4.9,
      description: 'Command your fleet and conquer the galaxy in this strategic space opera.',
      image: '/images/featured-3.jpg'
    }
  ];

  const handleGameClick = (game) => {
    if (onGameClick) {
      onGameClick(game);
    }
  };

  return (
    <div className="home-page">
      <section className="hero-section">
        <Carousel items={carouselItems} />
      </section>

      <section className="featured-section">
        <h2 className="section-heading">Featured Games</h2>
        <div className="game-cards-container">
          {featuredGames.map(game => (
            <article 
              key={game.id} 
              className="game-card"
              onClick={() => handleGameClick(game)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleGameClick(game);
                }
              }}
            >
              <div className="card-image-wrapper">
                <img 
                  src={game.image} 
                  alt={`${game.title} game cover`}
                  className="card-image"
                />
                <div className="card-overlay">
                  <span className="card-rating-badge" aria-label={`Rating: ${game.rating} out of 5 stars`}>
                    ⭐ {game.rating}
                  </span>
                </div>
              </div>
              <div className="card-content">
                <h3 className="card-title">{game.title}</h3>
                <p className="card-genre">{game.genre}</p>
                <p className="card-description">{game.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="stats-section">
        <h2 className="section-heading">Join Our Community</h2>
        <div className="stats-grid">
          <div className="stat-card stat-card-purple">
            <div className="stat-icon">🎮</div>
            <p className="stat-number">1,250</p>
            <p className="stat-label">Games in Library</p>
          </div>
          <div className="stat-card stat-card-blue">
            <div className="stat-icon">⭐</div>
            <p className="stat-number">45,000</p>
            <p className="stat-label">User Reviews</p>
          </div>
          <div className="stat-card stat-card-pink">
            <div className="stat-icon">👥</div>
            <p className="stat-number">100,000</p>
            <p className="stat-label">Active Members</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Start Gaming?</h2>
          <p className="cta-text">
            Join thousands of gamers discovering new adventures every day
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;