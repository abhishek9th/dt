// Route suggestion panel showing journey details
import { Route, Info } from 'lucide-react';
import { Station } from '../types';
import { findRoute } from '../mockData';

interface RouteSuggestionProps {
  fromStation: Station | null;
  toStation: Station | null;
}

export const RouteSuggestion = ({ fromStation, toStation }: RouteSuggestionProps) => {
  const route = findRoute(fromStation, toStation);

  if (!fromStation || !toStation) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-2 mb-3">
          <Route className="w-5 h-5 text-gray-400" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Route Suggestion
          </h2>
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Select your starting station and destination to see the suggested route.
        </p>
      </div>
    );
  }

  if (!route) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-2 mb-3">
          <Route className="w-5 h-5 text-gray-400" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Route Suggestion
          </h2>
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Please select different stations.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 rounded-lg shadow-sm p-6 border-2 border-teal-200 dark:border-teal-800">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center flex-shrink-0">
          <Route className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Suggested Route
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {route.message}
          </p>

          {route.isDirect && (
            <div className="mt-3 flex items-center gap-2 text-sm text-teal-700 dark:text-teal-400">
              <Info className="w-4 h-4" />
              <span>Direct route available - no interchange needed</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
