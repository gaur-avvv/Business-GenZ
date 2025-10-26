
import React, { useState } from 'react';
import { Icon } from './Icon';
import type { Mode } from '../App';
import { t, Language } from '../utils/i18n';

interface GeneratorFormProps {
  onGenerate: (userInput: string, mode: Mode, enableThinking: boolean, location: string, contentUrl: string) => void;
  disabled: boolean;
  language: Language;
}

export const GeneratorForm: React.FC<GeneratorFormProps> = ({ onGenerate, disabled, language }) => {
  const [userInput, setUserInput] = useState('');
  const [mode, setMode] = useState<Mode>('new');
  const [enableThinking, setEnableThinking] = useState(false);
  const [locationQuery, setLocationQuery] = useState('');
  const [locationStatus, setLocationStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [contentUrl, setContentUrl] = useState('');

  const modeConfig = {
    new: {
        label: t(language, 'formLabelNew'),
        placeholder: t(language, 'formPlaceholderNew'),
        buttonText: t(language, 'formButtonNew')
    },
    improve: {
        label: t(language, 'formLabelImprove'),
        placeholder: t(language, 'formPlaceholderImprove'),
        buttonText: t(language, 'formButtonImprove')
    }
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
        setLocationStatus('loading');
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const coords = `lat: ${position.coords.latitude.toFixed(4)}, long: ${position.coords.longitude.toFixed(4)}`;
                setLocationQuery(coords);
                setLocationStatus('success');
            },
            (error) => {
                console.error("Geolocation error:", error);
                setLocationStatus('error');
            }
        );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(userInput, mode, enableThinking, locationQuery, contentUrl);
  };

  return (
    <div className="bg-base-200 p-6 rounded-xl shadow-lg border border-base-300">
        <div className="flex border-b border-base-300 mb-4">
            <button 
                onClick={() => setMode('new')}
                className={`px-4 py-2 text-sm font-medium transition-colors ${mode === 'new' ? 'border-b-2 border-brand-secondary text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
            >
                {t(language, 'formTabNew')}
            </button>
            <button 
                onClick={() => setMode('improve')}
                className={`px-4 py-2 text-sm font-medium transition-colors ${mode === 'improve' ? 'border-b-2 border-brand-secondary text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
            >
                {t(language, 'formTabImprove')}
            </button>
        </div>
        <form onSubmit={handleSubmit}>
            <label htmlFor="userInput" className="block text-lg font-semibold text-text-secondary mb-3">
                {modeConfig[mode].label}
            </label>
            <div className="relative">
                <textarea
                id="userInput"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder={modeConfig[mode].placeholder}
                className="w-full bg-base-100 border border-base-300 rounded-lg p-4 focus:ring-2 focus:ring-brand-secondary focus:outline-none resize-none transition-colors"
                rows={3}
                disabled={disabled}
                />
            </div>

            <div className="mt-4 space-y-4 text-sm">
                <label className="flex items-center space-x-3 p-3 bg-base-100 rounded-lg cursor-pointer hover:bg-base-300/50 transition-colors">
                    <input 
                        type="checkbox"
                        checked={enableThinking}
                        onChange={(e) => setEnableThinking(e.target.checked)}
                        className="h-4 w-4 rounded border-base-300 bg-base-300 text-brand-secondary focus:ring-brand-secondary"
                    />
                    <span className="flex items-center font-medium text-text-secondary">
                        <Icon name="brain-circuit" className="w-5 h-5 mr-2 text-brand-light"/>
                        {t(language, 'deepAnalysis')}
                    </span>
                </label>
                <div>
                    <label htmlFor="locationInput" className="block text-sm font-medium text-text-secondary mb-2">
                    {t(language, 'locationLabel')}
                    </label>
                    <div className="relative">
                        <input
                            type="text"
                            id="locationInput"
                            value={locationQuery}
                            onChange={(e) => {
                                setLocationQuery(e.target.value);
                                if(locationStatus !== 'idle') setLocationStatus('idle');
                            }}
                            placeholder={t(language, 'locationPlaceholder')}
                            className="w-full bg-base-100 border border-base-300 rounded-lg p-3 pr-10 focus:ring-2 focus:ring-brand-secondary focus:outline-none transition-colors"
                            disabled={disabled}
                        />
                        <button
                            type="button"
                            onClick={handleGetLocation}
                            disabled={locationStatus === 'loading'}
                            className="absolute inset-y-0 right-0 flex items-center px-3 text-text-secondary hover:text-text-primary disabled:opacity-50 disabled:cursor-wait"
                            aria-label={t(language, 'useMyLocation')}
                        >
                            {locationStatus === 'loading' ? (
                                <div className="w-5 h-5 border-2 border-text-secondary border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <Icon name="location" className={`w-5 h-5 transition-colors ${locationStatus === 'success' ? 'text-green-500' : locationStatus === 'error' ? 'text-red-500' : ''}`} />
                            )}
                        </button>
                    </div>
                </div>
                <div>
                    <label htmlFor="contentUrlInput" className="block text-sm font-medium text-text-secondary mb-2">
                        {t(language, 'inspirationLabel')}
                    </label>
                    <div className="relative">
                        <input
                            type="url"
                            id="contentUrlInput"
                            value={contentUrl}
                            onChange={(e) => setContentUrl(e.target.value)}
                            placeholder={t(language, 'inspirationPlaceholder')}
                            className="w-full bg-base-100 border border-base-300 rounded-lg p-3 focus:ring-2 focus:ring-brand-secondary focus:outline-none transition-colors"
                            disabled={disabled}
                        />
                    </div>
                </div>
            </div>

            <button
                type="submit"
                disabled={disabled}
                className="mt-6 w-full flex items-center justify-center bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-dark transition-all duration-300 disabled:bg-base-300 disabled:cursor-not-allowed transform hover:scale-105 disabled:scale-100"
            >
                <Icon name="idea" className="w-5 h-5 mr-2" />
                {disabled ? t(language, 'generating') : modeConfig[mode].buttonText}
            </button>
        </form>
    </div>
  );
};
