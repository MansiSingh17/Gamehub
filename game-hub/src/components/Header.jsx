import Navigation from './Navigation';
import '../styles/header.css';

function Header({ currentPage, setCurrentPage, theme, setTheme }) {
  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="main-header">
      <div className="header-content">
        <div className="logo-section">
          <h1 className="site-title">GameHub</h1>
          <p className="site-tagline">Your Gaming Universe</p>
        </div>
        
        <Navigation 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
        />
        
        <button 
          className="theme-toggle" 
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </header>
  );
}

export default Header;