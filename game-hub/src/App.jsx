import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Games from './components/Games';
import Reviews from './components/Reviews';
import Community from './components/Community';
import GameModal from './components/GameModal';
import './styles/global.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [theme, setTheme] = useState('dark');
  const [selectedGame, setSelectedGame] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // State lifted up to persist across page navigation
  const [reviews, setReviews] = useState([
    { id: 1, game: 'Cyber Legends', rating: 5, reviewer: 'GamerPro', text: 'Amazing graphics and gameplay!' },
    { id: 2, game: 'Fantasy Quest Online', rating: 4, reviewer: 'RPGFan', text: 'Great story but needs better balance.' }
  ]);

  // Deep Linking: Initialize page from URL
  useEffect(() => {
    const path = window.location.pathname;
    const pageMap = {
      '/': 'home',
      '/games': 'games',
      '/reviews': 'reviews',
      '/community': 'community'
    };
    
    const page = pageMap[path] || 'home';
    setCurrentPage(page);
  }, []);

  // Deep Linking: Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const pageMap = {
        '/': 'home',
        '/games': 'games',
        '/reviews': 'reviews',
        '/community': 'community'
      };
      
      const page = pageMap[path] || 'home';
      setCurrentPage(page);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Deep Linking: Navigate to page and update URL
  const navigateToPage = (page) => {
    const pathMap = {
      'home': '/',
      'games': '/games',
      'reviews': '/reviews',
      'community': '/community'
    };
    
    const path = pathMap[page] || '/';
    window.history.pushState({}, '', path);
    setCurrentPage(page);
  };

  // Modal functions
  const openGameModal = (game) => {
    setSelectedGame(game);
    setIsModalOpen(true);
  };

  const closeGameModal = () => {
    setIsModalOpen(false);
    setSelectedGame(null);
  };

  // Add review function
  const addReview = (newReview) => {
    setReviews([...reviews, { ...newReview, id: reviews.length + 1 }]);
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home onGameClick={openGameModal} />;
      case 'games':
        return <Games onGameClick={openGameModal} />;
      case 'reviews':
        return <Reviews reviews={reviews} onAddReview={addReview} />;
      case 'community':
        return <Community />;
      default:
        return <Home onGameClick={openGameModal} />;
    }
  };

  return (
    <div className={`app-container theme-${theme}`}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      
      <Header 
        currentPage={currentPage} 
        setCurrentPage={navigateToPage}
        theme={theme}
        setTheme={setTheme}
      />
      
      <main id="main-content">
        {renderPage()}
      </main>
      
      <Footer />

      <GameModal 
        game={selectedGame}
        isOpen={isModalOpen}
        onClose={closeGameModal}
      />
    </div>
  );
}

export default App;