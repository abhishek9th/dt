// Individual train card component
import { useState } from 'react';
import { Clock, Zap } from 'lucide-react';
import { Train, MetroLine } from '../types';
import { CoachDisplay } from './CoachDisplay';

interface TrainCardProps {
  train: Train;
  onBook: (train: Train, bestCoachId: number) => void;
}

export const TrainCard = ({ train, onBook }: TrainCardProps) => {
  const [hoveredCoach, setHoveredCoach] = useState<number | null>(null);

  const bestCoach = train.coaches.reduce((best, coach) =>
    coach.vacancy > best.vacancy ? coach : best
  );

  const formatETA = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getLineBadgeColor = (line: MetroLine) => {
    const colors = {
      yellow: 'bg-yellow-400 text-gray-900',
      blue: 'bg-blue-500 text-white',
      red: 'bg-red-500 text-white',
      violet: 'bg-purple-600 text-white',
    };
    return colors[line];
  };

  const isArriving = train.etaSeconds <= 120;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow p-5 border border-gray-200 dark:border-gray-700">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${getLineBadgeColor(train.line)}`}
          >
            {train.line.charAt(0).toUpperCase() + train.line.slice(1)} Line
          </span>
          <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
            {train.trainId}
          </span>
        </div>

        <div
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${
            isArriving
              ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
          }`}
          aria-live="polite"
        >
          {isArriving && <Zap className="w-4 h-4" />}
          <Clock className="w-4 h-4" />
          <span className="font-semibold text-sm tabular-nums">
            {formatETA(train.etaSeconds)}
          </span>
        </div>
      </div>

      <CoachDisplay
        coaches={train.coaches}
        bestCoachId={bestCoach.id}
        onCoachHover={setHoveredCoach}
      />

      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          <span className="font-medium text-teal-600 dark:text-teal-400">
            Best: Coach {bestCoach.id}
          </span>
          <span className="text-gray-400 dark:text-gray-500 mx-2">•</span>
          <span>{bestCoach.vacancy}% vacancy</span>
        </div>

        <button
          onClick={() => onBook(train, bestCoach.id)}
          className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
          aria-label={`Book train ${train.trainId}, coach ${bestCoach.id}`}
        >
          Book
        </button>
      </div>
    </div>
  );
};
