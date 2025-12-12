// Line tabs for filtering trains by metro line
import { MetroLine } from '../types';

interface LineTabsProps {
  selectedLine: MetroLine;
  onSelectLine: (line: MetroLine) => void;
}

const lines: { value: MetroLine; label: string; color: string }[] = [
  { value: 'yellow', label: 'Yellow', color: 'border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400' },
  { value: 'blue', label: 'Blue', color: 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400' },
  { value: 'red', label: 'Red', color: 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400' },
  { value: 'violet', label: 'Violet', color: 'border-purple-600 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400' },
];

export const LineTabs = ({ selectedLine, onSelectLine }: LineTabsProps) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-2">
      <div className="flex gap-2 overflow-x-auto" role="tablist">
        {lines.map((line) => {
          const isActive = selectedLine === line.value;
          return (
            <button
              key={line.value}
              onClick={() => onSelectLine(line.value)}
              className={`
                flex-1 min-w-[100px] px-4 py-3 rounded-lg font-medium transition-all
                border-2
                ${isActive
                  ? `${line.color} shadow-md`
                  : 'border-transparent bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                }
              `}
              role="tab"
              aria-selected={isActive}
              aria-label={`${line.label} Line`}
            >
              {line.label} Line
            </button>
          );
        })}
      </div>
    </div>
  );
};
