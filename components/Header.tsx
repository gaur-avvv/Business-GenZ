
import React from 'react';
import { Icon } from './Icon';
import { t, Language } from '../utils/i18n';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onSettingsClick: () => void;
}

const LanguageButton: React.FC<{
    lang: Language;
    currentLang: Language;
    onClick: (lang: Language) => void;
    label: string;
}> = ({ lang, currentLang, onClick, label}) => (
    <button
        onClick={() => onClick(lang)}
        className={`px-3 py-1 text-sm font-bold rounded-md transition-colors ${
            currentLang === lang
            ? 'bg-brand-secondary text-white'
            : 'text-text-secondary hover:bg-base-300'
        }`}
    >
        {label}
    </button>
);


export const Header: React.FC<HeaderProps> = ({ language, onLanguageChange, onSettingsClick }) => {
  return (
    <header className="bg-base-200/50 backdrop-blur-sm sticky top-0 z-10 border-b border-base-300">
      <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="bg-brand-secondary p-2 rounded-lg">
             <Icon name="idea" className="w-6 h-6 text-white"/>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-text-primary tracking-tight">
            {t(language, 'headerTitle')}
          </h1>
        </div>
        <div className="flex items-center space-x-2">
            <div className="flex items-center bg-base-100 border border-base-300 rounded-lg p-1">
                <LanguageButton lang="en" currentLang={language} onClick={onLanguageChange} label={t(language, 'langEn')} />
                <LanguageButton lang="hi" currentLang={language} onClick={onLanguageChange} label={t(language, 'langHi')} />
            </div>
             <button onClick={onSettingsClick} className="p-2 text-text-secondary hover:bg-base-300 rounded-lg transition-colors" aria-label={t(language, 'settings')}>
                <Icon name="settings" className="w-6 h-6" />
            </button>
        </div>
      </div>
    </header>
  );
};
