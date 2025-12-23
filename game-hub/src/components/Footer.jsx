import '../styles/footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-heading">GameHub</h3>
          <p className="footer-text">Your ultimate gaming community</p>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-subheading">Quick Links</h4>
          <ul className="footer-links">
            <li>
              <a href="https://twitter.com/gamehub" className="footer-link">
                Follow us on Twitter
              </a>
            </li>
            <li>
              <a href="https://discord.com/gamehub" className="footer-link">
                Join our Discord server
              </a>
            </li>
            <li>
              <a href="https://reddit.com/r/gamehub" className="footer-link">
                Visit our subreddit
              </a>
            </li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-subheading">Legal</h4>
          <ul className="footer-links">
            <li>
              <a href="https://gamehub.com/privacy" className="footer-link">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="https://gamehub.com/terms" className="footer-link">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p className="copyright">
          &copy; {currentYear} GameHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;