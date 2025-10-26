
import React, { useState } from 'react';
import type { BusinessIdea } from '../types';
import type { Mode } from '../App';
import { AudioPlayer } from './AudioPlayer';
import { Icon } from './Icon';
import { t, Language } from '../utils/i18n';
import { downloadTextFile, downloadWavFile } from '../utils/download';

interface ResultCardProps {
  idea: BusinessIdea;
  mode: Mode;
  audioData: string | null;
  language: Language;
  onRegenerate: (refinementInput: string) => void;
  isRefining: boolean;
}

const ResultSection: React.FC<{ title: string; icon: string; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="border-t border-base-300 pt-4">
        <h3 className="text-lg font-semibold text-brand-light flex items-center mb-2">
            <Icon name={icon} className="w-5 h-5 mr-3" />
            {title}
        </h3>
        <div className="text-text-secondary prose prose-invert max-w-none prose-p:my-2">
            {children}
        </div>
    </div>
);

const ActionButton: React.FC<{ onClick: () => void; icon: string; disabled?: boolean; children: React.ReactNode }> = ({ onClick, icon, disabled, children }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className="flex items-center justify-center space-x-2 px-4 py-2 bg-base-300/50 rounded-lg hover:bg-base-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm text-text-secondary font-medium"
    >
        <Icon name={icon} className="w-4 h-4" />
        <span>{children}</span>
    </button>
);


export const ResultCard: React.FC<ResultCardProps> = ({ idea, mode, audioData, language, onRegenerate, isRefining }) => {
    const [refinementInput, setRefinementInput] = useState('');
    
    const content = {
        new: {
            insightTitle: t(language, 'insightTitleNew'),
            insightIcon: "market",
            storyTitle: t(language, 'storyTitleNew'),
        },
        improve: {
            insightTitle: t(language, 'insightTitleImprove'),
            insightIcon: "chart-bar",
            storyTitle: t(language, 'storyTitleImprove'),
        }
    };
    
    const { insightTitle, insightIcon, storyTitle } = content[mode];

    const handleDownloadIdea = () => {
        const sections = [
            `# ${idea.idea}`,
            `## ${insightTitle}`,
            idea.marketInsight,
            `## ${t(language, 'corePrincipleTitle')}`,
            idea.corePrinciple,
            `## ${storyTitle}`,
            idea.story,
        ];
        if (idea.sources && idea.sources.length > 0) {
            sections.push(`## ${t(language, 'sourcesTitle')}`);
            const sourceLinks = idea.sources.map(s => `- [${s.title}](${s.uri})`).join('\n');
            sections.push(sourceLinks);
        }
        const markdownContent = sections.join('\n\n');
        downloadTextFile(markdownContent, `${idea.idea.slice(0, 20)}.md`, 'text/markdown');
    };

    const handleDownloadAudio = () => {
        if (audioData) {
            downloadWavFile(audioData, `${idea.idea.slice(0, 20)}.wav`);
        }
    };

    const handleRefineSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (refinementInput.trim()) {
            onRegenerate(refinementInput);
        }
    };

  return (
    <div className="bg-base-200 rounded-xl shadow-2xl p-6 md:p-8 space-y-6 border border-base-300 animate-fade-in">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          {idea.idea}
        </h2>
      </div>

      <div className="flex justify-center items-center gap-3 pt-2">
        <ActionButton onClick={handleDownloadIdea} icon="download">
            {t(language, 'downloadIdea')}
        </ActionButton>
        <ActionButton onClick={handleDownloadAudio} icon="download" disabled={!audioData}>
            {t(language, 'downloadAudio')}
        </ActionButton>
      </div>
      
      <ResultSection title={insightTitle} icon={insightIcon}>
          <p>{idea.marketInsight}</p>
      </ResultSection>

      <ResultSection title={t(language, 'corePrincipleTitle')} icon="book">
          <p>{idea.corePrinciple}</p>
      </ResultSection>
      
      <ResultSection title={storyTitle} icon="story">
        {audioData && <AudioPlayer audioData={audioData} />}
        <div className="mt-4 space-y-3">
          {idea.story.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </ResultSection>

      {idea.sources && idea.sources.length > 0 && (
        <ResultSection title={t(language, 'sourcesTitle')} icon="search">
            <ul className="list-disc pl-5 space-y-2 text-sm">
                {idea.sources.map((source, index) => (
                    <li key={index}>
                        <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 hover:underline transition-colors">
                            {source.title}
                        </a>
                    </li>
                ))}
            </ul>
        </ResultSection>
      )}

      {/* Refinement Section */}
      <div className="border-t border-base-300 pt-6">
        <h3 className="text-lg font-semibold text-brand-light flex items-center mb-3">
            <Icon name="sparkles" className="w-5 h-5 mr-3" />
            {t(language, 'refineTitle')}
        </h3>
        <form onSubmit={handleRefineSubmit} className="space-y-3">
             <textarea
                value={refinementInput}
                onChange={(e) => setRefinementInput(e.target.value)}
                placeholder={t(language, 'refinePlaceholder')}
                className="w-full bg-base-100 border border-base-300 rounded-lg p-3 focus:ring-2 focus:ring-brand-secondary focus:outline-none resize-none transition-colors"
                rows={2}
                disabled={isRefining}
            />
            <button
                type="submit"
                disabled={isRefining || !refinementInput.trim()}
                className="w-full flex items-center justify-center bg-brand-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-dark transition-all duration-300 disabled:bg-base-300 disabled:cursor-not-allowed"
            >
                <Icon name="sparkles" className="w-5 h-5 mr-2" />
                {isRefining ? t(language, 'refining') : t(language, 'refineButton')}
            </button>
        </form>
      </div>

    </div>
  );
};