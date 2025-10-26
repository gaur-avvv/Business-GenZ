import React from 'react';
import { Icon } from './Icon';
import { t, Language } from '../utils/i18n';

const Feature: React.FC<{ icon: string, title: string, children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="flex items-start space-x-4">
    <div className="flex-shrink-0 bg-brand-primary p-3 rounded-full">
      <Icon name={icon} className="w-6 h-6 text-white" />
    </div>
    <div>
      <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
      <p className="text-text-secondary mt-1">{children}</p>
    </div>
  </div>
);

interface WelcomeProps {
    language: Language;
}

export const Welcome: React.FC<WelcomeProps> = ({ language }) => {
  return (
    <div className="bg-base-200/50 rounded-xl p-8 border border-base-300">
      <h2 className="text-3xl font-bold text-center text-text-primary mb-2">{t(language, 'welcomeTitle')}</h2>
      <p className="text-center text-text-secondary mb-8 max-w-2xl mx-auto">
        {t(language, 'welcomeDescription')}
      </p>
      <div className="grid md:grid-cols-2 gap-8">
        <Feature icon="market" title={t(language, 'feature1Title')}>
          {t(language, 'feature1Description')}
        </Feature>
        <Feature icon="book" title={t(language, 'feature2Title')}>
          {t(language, 'feature2Description')}
        </Feature>
        <Feature icon="story" title={t(language, 'feature3Title')}>
          {t(language, 'feature3Description')}
        </Feature>
        <Feature icon="play" title={t(language, 'feature4Title')}>
          {t(language, 'feature4Description')}
        </Feature>
      </div>
       <p className="text-center text-sm text-base-300 mt-8">
        {t(language, 'welcomeReady')}
      </p>
    </div>
  );
};