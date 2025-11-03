import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  
  const handleLanguageChange = (language) => {
    i18n.changeLanguage(language);
    // Sauvegarder la préférence
    localStorage.setItem('yekola-language', language);
  };

  const currentLanguage = i18n.language;

  return (
    <div className="language-switcher">
      <div className="language-dropdown">
        <button className="language-current">
          {currentLanguage === 'fr' ? '🇫🇷 FR' : '🇬🇧 EN'}
          <span className="dropdown-arrow">▼</span>
        </button>
        <div className="language-options">
          <button 
            className={`language-option ${currentLanguage === 'fr' ? 'active' : ''}`}
            onClick={() => handleLanguageChange('fr')}
          >
            🇫🇷 Français
          </button>
          <button 
            className={`language-option ${currentLanguage === 'en' ? 'active' : ''}`}
            onClick={() => handleLanguageChange('en')}
          >
            🇬🇧 English
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSwitcher;