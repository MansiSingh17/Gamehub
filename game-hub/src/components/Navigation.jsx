import { useState } from 'react';
import '../styles/navigation.css';

function Navigation({ currentPage, setCurrentPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleNavClick = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <nav className="main-navigation" aria-label="Main navigation">
      <button 
        className="hamburger-menu" 
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
        aria-expanded={isMenuOpen}
      >
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>

      <ul className={`nav-list ${isMenuOpen ? 'nav-open' : ''}`}>
        <li className="nav-item">
          <button 
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            Home
          </button>
        </li>
        
        <li className="nav-item dropdown-container">
          <button 
            className={`nav-link ${currentPage === 'games' || currentPage === 'reviews' ? 'active' : ''}`}
            onClick={toggleDropdown}
            aria-expanded={isDropdownOpen}
            aria-haspopup="true"
          >
            Browse ▾
          </button>
          {isDropdownOpen && (
            <ul className="dropdown-menu">
              <li>
                <button 
                  className="dropdown-link"
                  onClick={() => handleNavClick('games')}
                >
                  Games Library
                </button>
              </li>
              <li>
                <button 
                  className="dropdown-link"
                  onClick={() => handleNavClick('reviews')}
                >
                  Reviews
                </button>
              </li>
            </ul>
          )}
        </li>
        
        <li className="nav-item">
          <button 
            className={`nav-link ${currentPage === 'community' ? 'active' : ''}`}
            onClick={() => handleNavClick('community')}
          >
            Community
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;