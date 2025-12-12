// Coach vacancy display component
import { Coach } from '../types';
import { Users } from 'lucide-react';

interface CoachDisplayProps {
  coaches: Coach[];
  bestCoachId: number;
  onCoachHover?: (coachId: number | null) => void;
}

export const CoachDisplay = ({ coaches, bestCoachId, onCoachHover }: CoachDisplayProps) => {
  const getVacancyColor = (vacancy: number) => {
    if (vacancy >= 60) return 'bg-green-500';
    if (vacancy >= 35) return 'bg-yellow-400';
    return 'bg-red-500';
  };

  const getVacancyLabel = (vacancy: number) => {
    if (vacancy >= 60) return 'High';
    if (vacancy >= 35) return 'Medium';
    return 'Low';
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
        <Users className="w-3.5 h-3.5" />
        <span>Coach Vacancy</span>
      </div>

      <div className="flex gap-1.5">
        {coaches.map((coach) => {
          const isBest = coach.id === bestCoachId;
          return (
            <div
              key={coach.id}
              className="relative flex-1 group"
              onMouseEnter={() => onCoachHover?.(coach.id)}
              onMouseLeave={() => onCoachHover?.(null)}
            >
              <div
                className={`
                  h-8 rounded transition-all cursor-pointer
                  ${getVacancyColor(coach.vacancy)}
                  ${isBest ? 'ring-2 ring-teal-600 ring-offset-2 dark:ring-offset-gray-800' : ''}
                  hover:brightness-110
                `}
                role="progressbar"
                aria-valuenow={coach.vacancy}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Coach ${coach.id}: ${coach.vacancy}% vacancy`}
              />

              {isBest && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-teal-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">✓</span>
                </div>
              )}

              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-10">
                Coach {coach.id}: {coach.vacancy}%
                <br />
                {getVacancyLabel(coach.vacancy)} vacancy
                {isBest && (
                  <>
                    <br />
                    <span className="text-teal-400">★ Best Choice</span>
                  </>
                )}
                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900 dark:border-t-gray-700" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 text-xs text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-green-500" />
          <span>High</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-yellow-400" />
          <span>Medium</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-red-500" />
          <span>Low</span>
        </div>
      </div>
    </div>
  );
};
