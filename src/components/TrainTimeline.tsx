// Timeline of upcoming trains
import { Train } from '../types';
import { TrainCard } from './TrainCard';
import { Clock } from 'lucide-react';

interface TrainTimelineProps {
  trains: Train[];
  onBook: (train: Train, bestCoachId: number) => void;
}

export const TrainTimeline = ({ trains, onBook }: TrainTimelineProps) => {
  if (trains.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-12 text-center">
        <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
        <p className="text-gray-500 dark:text-gray-400">
          No trains available for this line at the moment.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Upcoming Trains
        </h2>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Live updates every 3 seconds
        </div>
      </div>

      <div className="grid gap-4" role="list">
        {trains.map((train) => (
          <TrainCard key={train.trainId} train={train} onBook={onBook} />
        ))}
      </div>
    </div>
  );
};
