
import React from 'react';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import { Icon } from './Icon';

interface AudioPlayerProps {
  audioData: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ audioData }) => {
  const { isPlaying, duration, progress, togglePlayPause } = useAudioPlayer(audioData);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const progressPercentage = duration > 0 ? (progress / duration) * 100 : 0;

  return (
    <div className="flex items-center space-x-4 bg-base-300/50 p-3 rounded-lg w-full mb-4">
      <button
        onClick={togglePlayPause}
        className="p-2 bg-brand-secondary text-white rounded-full hover:bg-brand-dark transition-colors focus:outline-none focus:ring-2 focus:ring-brand-secondary focus:ring-offset-2 focus:ring-offset-base-300"
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        <Icon name={isPlaying ? 'pause' : 'play'} className="w-5 h-5" />
      </button>
      <div className="flex-grow flex items-center space-x-3">
        <span className="text-xs font-mono text-text-secondary w-10 text-center">{formatTime(progress)}</span>
        <div className="w-full bg-base-100 rounded-full h-2">
          <div
            className="bg-brand-secondary h-2 rounded-full"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <span className="text-xs font-mono text-text-secondary w-10 text-center">{formatTime(duration)}</span>
      </div>
    </div>
  );
};
