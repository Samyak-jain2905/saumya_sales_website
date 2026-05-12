import React from 'react';

export const LanguageSwitcher = ({ currentLang, onSwitch }) => (
  <div className="lang-segment-control">
    <button 
      onClick={() => onSwitch('en')} 
      className={`lang-btn ${currentLang === 'en' ? 'active' : ''}`}
    >
      EN
    </button>
    <button 
      onClick={() => onSwitch('hi')} 
      className={`lang-btn ${currentLang === 'hi' ? 'active' : ''}`}
    >
      HI
    </button>
  </div>
);

export const FestivalBanner = ({ message }) => (
  <div className="festival-banner" style={{ 
    background: 'linear-gradient(90deg, #b91c1c, #dc2626)', 
    color: 'white', 
    padding: '0.5rem', 
    textAlign: 'center', 
    fontSize: '0.9rem',
    fontWeight: 'bold',
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    zIndex: 2000,
    boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
  }}>
    <span role="img" aria-label="gift">🎁</span> {message} <span role="img" aria-label="firecracker">🎇</span>
  </div>
);
