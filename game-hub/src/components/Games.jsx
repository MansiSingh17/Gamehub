import { useState } from 'react';
import '../styles/games.css';

function Games({ onGameClick }) {
  const allGames = [
    { id: 1, title: 'Cyber Legends', genre: 'Action', platform: 'PC', rating: 4.8, image: '/images/game-1.jpg', description: 'Explore a futuristic world filled with cybernetic enhancements.' },
    { id: 2, title: 'Fantasy Quest Online', genre: 'RPG', platform: 'Console', rating: 4.6, image: '/images/game-2.jpg', description: 'Join thousands of players in this fantasy adventure.' },
    { id: 3, title: 'Space Warriors', genre: 'Strategy', platform: 'PC', rating: 4.9, image: '/images/game-3.jpg', description: 'Command your fleet and conquer the galaxy.' },
    { id: 4, title: 'Racing Thunder', genre: 'Racing', platform: 'Mobile', rating: 4.2, image: '/images/game-4.jpg', description: 'Experience high-speed racing action.' },
    { id: 5, title: 'Horror Mansion', genre: 'Horror', platform: 'PC', rating: 4.5, image: '/images/game-5.jpg', description: 'Survive the terrifying nights in this haunted mansion.' },
    { id: 6, title: 'Battle Royale X', genre: 'Action', platform: 'Console', rating: 4.7, image: '/images/game-6.jpg', description: 'Be the last one standing in this intense battle.' },
    { id: 7, title: 'Puzzle Master', genre: 'Puzzle', platform: 'Mobile', rating: 4.4, image: '/images/game-7.jpg', description: 'Challenge your mind with intricate puzzles.' },
    { id: 8, title: 'Medieval Knights', genre: 'RPG', platform: 'PC', rating: 4.8, image: '/images/game-8.jpg', description: 'Embark on a medieval adventure.' },
    { id: 9, title: 'City Builder Pro', genre: 'Strategy', platform: 'PC', rating: 4.3, image: '/images/game-9.jpg', description: 'Build and manage your dream city.' }
  ];

  const [filterGenre, setFilterGenre] = useState('All');
  const [filterPlatform, setFilterPlatform] = useState('All');
  const [sortBy, setSortBy] = useState('title');

  const getFilteredAndSortedGames = () => {
    let filtered = [...allGames];

    if (filterGenre !== 'All') {
      filtered = filtered.filter(game => game.genre === filterGenre);
    }

    if (filterPlatform !== 'All') {
      filtered = filtered.filter(game => game.platform === filterPlatform);
    }

    filtered.sort((a, b) => {
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      } else if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      return 0;
    });

    return filtered;
  };

  const displayedGames = getFilteredAndSortedGames();

  const handleGameClick = (game) => {
    if (onGameClick) {
      onGameClick(game);
    }
  };

  return (
    <div className="games-page">
      <h2 className="page-title">Games Library</h2>
      
      <section className="filters-section">
        <div className="filter-group">
          <label htmlFor="genre-filter" className="filter-label">
            Filter by Genre:
          </label>
          <select 
            id="genre-filter"
            value={filterGenre}
            onChange={(e) => setFilterGenre(e.target.value)}
            className="filter-select"
          >
            <option value="All">All Genres</option>
            <option value="Action">Action</option>
            <option value="RPG">RPG</option>
            <option value="Strategy">Strategy</option>
            <option value="Racing">Racing</option>
            <option value="Horror">Horror</option>
            <option value="Puzzle">Puzzle</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="platform-filter" className="filter-label">
            Filter by Platform:
          </label>
          <select 
            id="platform-filter"
            value={filterPlatform}
            onChange={(e) => setFilterPlatform(e.target.value)}
            className="filter-select"
          >
            <option value="All">All Platforms</option>
            <option value="PC">PC</option>
            <option value="Console">Console</option>
            <option value="Mobile">Mobile</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-select" className="filter-label">
            Sort by:
          </label>
          <select 
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="title">Title</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </section>

      <p className="results-count">
        Showing {displayedGames.length} of {allGames.length} games
      </p>

      <section className="games-grid">
        {displayedGames.map(game => (
          <article 
            key={game.id} 
            className="game-panel"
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
            <div className="panel-image-wrapper">
              <img 
                src={game.image} 
                alt={`${game.title} game cover`}
                className="panel-image"
              />
              <div className="panel-overlay">
                <span className="panel-rating" aria-label={`Rating: ${game.rating} out of 5 stars`}>
                  ⭐ {game.rating}
                </span>
              </div>
            </div>
            <div className="panel-content">
              <h3 className="panel-title">{game.title}</h3>
              <p className="panel-info">
                <span className="info-badge info-badge-genre">{game.genre}</span>
                <span className="info-badge info-badge-platform">{game.platform}</span>
              </p>
            </div>
          </article>
        ))}
      </section>

      {displayedGames.length === 0 && (
        <div className="no-results">
          <p className="no-results-icon">🎮</p>
          <p className="no-results-text">No games found matching your filters.</p>
          <p className="no-results-hint">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
}

export default Games;