
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { GeneratorForm } from './components/GeneratorForm';
import { ResultCard } from './components/ResultCard';
import { Loader } from './components/Loader';
import { generateBusinessIdea, generateImprovementStrategy, generateNarration, regenerateIdea } from './services/geminiService';
import type { BusinessIdea } from './types';
import { Welcome } from './components/Welcome';
import { t, Language } from './utils/i18n';
import { SettingsModal } from './components/SettingsModal';

type LoadingState = 'idle' | 'generating' | 'narrating' | 'refining' | 'error';
export type Mode = 'new' | 'improve';

interface GenerationParams {
    userInput: string;
    mode: Mode;
    enableThinking: boolean;
    location: string;
    contentUrl: string;
}

interface GeneratedResult {
    idea: BusinessIdea;
    mode: Mode;
}

export default function App(): React.JSX.Element {
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [generatedResult, setGeneratedResult] = useState<GeneratedResult | null>(null);
  const [audioData, setAudioData] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [lastGenerationParams, setLastGenerationParams] = useState<GenerationParams | null>(null);

  // State for API Key and Settings Modal
  const [userApiKey, setUserApiKey] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    const savedKey = localStorage.getItem('userApiKey');
    if (savedKey) {
      setUserApiKey(savedKey);
    }
  }, []);

  const handleSaveApiKey = (key: string) => {
    setUserApiKey(key);
    localStorage.setItem('userApiKey', key);
    setIsSettingsOpen(false);
  };

  const handleClearApiKey = () => {
    setUserApiKey(null);
    localStorage.removeItem('userApiKey');
    setIsSettingsOpen(false);
  };

  const getApiKey = useCallback(() => {
      return userApiKey || process.env.API_KEY;
  }, [userApiKey]);

  const handleGenerate = useCallback(async (
      userInput: string, 
      mode: Mode, 
      enableThinking: boolean, 
      location: string,
      contentUrl: string
    ) => {
    const apiKey = getApiKey();
    if (!apiKey) {
        setErrorMessage(t(language, 'apiKeyError'));
        setLoadingState('error');
        return;
    }
    const params = { userInput, mode, enableThinking, location, contentUrl };
    setLastGenerationParams(params);
    setLoadingState('generating');
    setErrorMessage(null);
    setGeneratedResult(null);
    setAudioData(null);

    try {
      const generationParams = { userInput, enableThinking, location, contentUrl, language, apiKey };
      const generatedIdea = mode === 'new'
        ? await generateBusinessIdea(generationParams)
        : await generateImprovementStrategy(generationParams);
        
      setGeneratedResult({ idea: generatedIdea, mode });
      setLoadingState('narrating');

      const narrationData = await generateNarration({ text: generatedIdea.story, language, apiKey });
      setAudioData(narrationData);
      setLoadingState('idle');

    } catch (err: unknown) {
      const error = err as Error;
      console.error(error);
      setErrorMessage(error.message || t(language, 'unknownError'));
      setLoadingState('error');
    }
  }, [language, getApiKey]);

  const handleRegenerate = useCallback(async (refinementInput: string) => {
    const apiKey = getApiKey();
    if (!apiKey) {
        setErrorMessage(t(language, 'apiKeyError'));
        setLoadingState('error');
        return;
    }

    if (!lastGenerationParams || !generatedResult) {
      setErrorMessage(t(language, 'unknownError'));
      setLoadingState('error');
      return;
    }
    
    setLoadingState('refining');
    setErrorMessage(null);
    setAudioData(null);

    try {
      const regenerationParams = {
        userInput: lastGenerationParams.userInput,
        enableThinking: lastGenerationParams.enableThinking,
        location: lastGenerationParams.location,
        contentUrl: lastGenerationParams.contentUrl,
        language: language,
        originalIdea: generatedResult.idea,
        refinement: refinementInput,
        apiKey
      };
      
      const refinedIdea = await regenerateIdea(regenerationParams);
        
      setGeneratedResult({ idea: refinedIdea, mode: generatedResult.mode });
      setLoadingState('narrating');

      const narrationData = await generateNarration({ text: refinedIdea.story, language, apiKey });
      setAudioData(narrationData);
      setLoadingState('idle');

    } catch (err: unknown) {
        const error = err as Error;
        console.error(error);
        setErrorMessage(error.message || t(language, 'unknownError'));
        setLoadingState('error');
    }

  }, [language, lastGenerationParams, generatedResult, getApiKey]);


  const renderContent = () => {
    if (loadingState === 'generating') {
      return <Loader message={t(language, 'loaderGenerating')} />;
    }

    if (loadingState === 'error') {
      return <div className="text-center p-8 bg-red-900/20 border border-red-500 rounded-lg text-red-300">{errorMessage}</div>;
    }

    if (generatedResult) {
      return (
        <ResultCard
          idea={generatedResult.idea}
          mode={generatedResult.mode}
          audioData={audioData}
          language={language}
          onRegenerate={handleRegenerate}
          isRefining={loadingState === 'refining'}
        />
      );
    }
    
    return <Welcome language={language}/>;
  };

  return (
    <div className="min-h-screen bg-base-100 text-text-primary">
      <Header 
        language={language}
        onLanguageChange={setLanguage}
        onSettingsClick={() => setIsSettingsOpen(true)}
      />
      <main className="container mx-auto p-4 md:p-8 max-w-4xl">
        <GeneratorForm 
            onGenerate={handleGenerate} 
            disabled={loadingState === 'generating' || loadingState === 'narrating' || loadingState === 'refining'}
            language={language}
        />
        <div className="mt-8">
          {renderContent()}
        </div>
      </main>
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveApiKey}
        onClear={handleClearApiKey}
        currentApiKey={userApiKey}
        language={language}
      />
    </div>
  );
}
