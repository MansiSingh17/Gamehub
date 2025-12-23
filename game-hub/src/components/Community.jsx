import { useState } from 'react';
import '../styles/community.css';

function Community() {
  const [activeTab, setActiveTab] = useState('about');
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const faqs = [
    {
      id: 1,
      question: 'How do I join the GameHub community?',
      answer: 'Simply create an account and start exploring our games library, writing reviews, and connecting with other gamers.'
    },
    {
      id: 2,
      question: 'Can I submit my own game for review?',
      answer: 'Yes! We welcome game developers to submit their games. Contact us through our community channels for more information.'
    },
    {
      id: 3,
      question: 'How are game ratings calculated?',
      answer: 'Game ratings are calculated based on user reviews and weighted by reviewer reputation and review quality.'
    }
  ];

  return (
    <div className="community-page">
      <h2 className="page-title">Community Hub</h2>

      <div className="tabs-container">
        <div className="tabs-header" role="tablist">
          <button
            role="tab"
            aria-selected={activeTab === 'about'}
            aria-controls="about-panel"
            id="about-tab"
            className={`tab-button ${activeTab === 'about' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('about')}
          >
            About Us
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'faq'}
            aria-controls="faq-panel"
            id="faq-tab"
            className={`tab-button ${activeTab === 'faq' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('faq')}
          >
            FAQ
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'contact'}
            aria-controls="contact-panel"
            id="contact-tab"
            className={`tab-button ${activeTab === 'contact' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('contact')}
          >
            Contact
          </button>
        </div>

        <div className="tabs-content">
          {activeTab === 'about' && (
            <section
              id="about-panel"
              role="tabpanel"
              aria-labelledby="about-tab"
              className="tab-panel"
            >
              <h3 className="tab-heading">About GameHub</h3>
              <p className="tab-text">
                GameHub is a vibrant community of gamers passionate about discovering 
                and sharing their gaming experiences. Founded in 2024, we have grown 
                to become one of the most trusted sources for game reviews and recommendations.
              </p>
              <p className="tab-text">
                Our mission is to connect gamers worldwide and provide a platform where 
                everyone can share their thoughts, discover new games, and be part of 
                a supportive gaming community.
              </p>
              <div className="features-list">
                <h4 className="features-heading">What We Offer</h4>
                <ul className="feature-items">
                  <li className="feature-item">Comprehensive game library across all platforms</li>
                  <li className="feature-item">Honest and detailed user reviews</li>
                  <li className="feature-item">Active community discussions</li>
                  <li className="feature-item">Regular gaming news and updates</li>
                </ul>
              </div>
            </section>
          )}

          {activeTab === 'faq' && (
            <section
              id="faq-panel"
              role="tabpanel"
              aria-labelledby="faq-tab"
              className="tab-panel"
            >
              <h3 className="tab-heading">Frequently Asked Questions</h3>
              <div className="accordion-container">
                {faqs.map(faq => (
                  <div key={faq.id} className="accordion-item">
                    <button
                      className="accordion-button"
                      onClick={() => toggleAccordion(faq.id)}
                      aria-expanded={openAccordion === faq.id}
                      aria-controls={`accordion-content-${faq.id}`}
                      id={`accordion-header-${faq.id}`}
                    >
                      <span className="accordion-question">{faq.question}</span>
                      <span className="accordion-icon" aria-hidden="true">
                        {openAccordion === faq.id ? '−' : '+'}
                      </span>
                    </button>
                    {openAccordion === faq.id && (
                      <div
                        id={`accordion-content-${faq.id}`}
                        role="region"
                        aria-labelledby={`accordion-header-${faq.id}`}
                        className="accordion-content"
                      >
                        <p className="accordion-answer">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTab === 'contact' && (
            <section
              id="contact-panel"
              role="tabpanel"
              aria-labelledby="contact-tab"
              className="tab-panel"
            >
              <h3 className="tab-heading">Get In Touch</h3>
              <p className="tab-text">
                Have questions or feedback? We would love to hear from you!
              </p>
              <div className="contact-info">
                <div className="contact-item">
                  <h4 className="contact-heading">Email</h4>
                  <a href="mailto:support@gamehub.com" className="contact-link">
                    support@gamehub.com
                  </a>
                </div>
                <div className="contact-item">
                  <h4 className="contact-heading">Social Media</h4>
                  <div className="social-links">
                    <a href="https://twitter.com/gamehub" className="social-link">
                      Twitter
                    </a>
                    <a href="https://discord.com/gamehub" className="social-link">
                      Discord
                    </a>
                    <a href="https://reddit.com/r/gamehub" className="social-link">
                      Reddit
                    </a>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default Community;