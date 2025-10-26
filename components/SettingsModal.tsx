
import React, { useState, useEffect } from 'react';
import { Icon } from './Icon';
import { t, Language } from '../utils/i18n';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (apiKey: string) => void;
  onClear: () => void;
  currentApiKey: string | null;
  language: Language;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, onSave, onClear, currentApiKey, language }) => {
  const [apiKeyInput, setApiKeyInput] = useState('');

  useEffect(() => {
    setApiKeyInput(currentApiKey || '');
  }, [currentApiKey, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(apiKeyInput);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity duration-300" onClick={onClose}>
      <div className="bg-base-200 rounded-xl shadow-2xl p-6 md:p-8 w-11/12 max-w-md relative border border-base-300" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-text-primary transition-colors">
          <Icon name="close" className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold mb-4 text-text-primary">{t(language, 'settingsTitle')}</h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="apiKey" className="block text-sm font-medium text-text-secondary mb-2">
              {t(language, 'apiKeyLabel')}
            </label>
            <input
              type="password"
              id="apiKey"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              className="w-full bg-base-300 border border-base-300 text-text-primary rounded-md px-3 py-2 focus:ring-2 focus:ring-brand-secondary focus:outline-none"
              placeholder={t(language, 'apiKeyPlaceholder')}
            />
             <p className="text-xs text-text-secondary mt-2">{t(language, 'apiKeyDescription')}</p>
          </div>
        </div>
        <div className="mt-6 flex justify-between items-center">
            <button
                onClick={handleSave}
                className="bg-brand-secondary text-white font-bold py-2 px-4 rounded-md hover:bg-brand-dark transition-colors focus:outline-none focus:ring-2 focus:ring-brand-secondary focus:ring-offset-2 focus:ring-offset-base-200"
            >
                {t(language, 'saveKeyButton')}
            </button>
            {currentApiKey && (
                 <button
                 onClick={onClear}
                 className="text-red-400 hover:text-red-300 text-sm font-medium"
               >
                 {t(language, 'removeKeyButton')}
               </button>
            )}
        </div>
      </div>
    </div>
  );
};
