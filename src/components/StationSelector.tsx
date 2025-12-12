// Station selector with typeahead search
import { useState, useRef, useEffect } from 'react';
import { MapPin, ChevronDown } from 'lucide-react';
import { Station } from '../types';

interface StationSelectorProps {
  label: string;
  stations: Station[];
  selectedStation: Station | null;
  onSelect: (station: Station) => void;
  excludeStation?: Station | null;
}

export const StationSelector = ({
  label,
  stations,
  selectedStation,
  onSelect,
  excludeStation,
}: StationSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter stations based on search term and exclude selected station in other dropdown
  const filteredStations = stations.filter(
    (station) =>
      station.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      station.id !== excludeStation?.id
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (station: Station) => {
    onSelect(station);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {label}
      </label>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-2 px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:border-teal-500 dark:hover:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span className="text-gray-900 dark:text-white">
            {selectedStation?.name || 'Select station'}
          </span>
        </div>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-10 w-full mt-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-80 overflow-hidden">
          <div className="p-2 border-b border-gray-200 dark:border-gray-600">
            <input
              type="text"
              placeholder="Search stations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-900 dark:text-white"
              autoFocus
            />
          </div>

          <ul className="max-h-60 overflow-y-auto" role="listbox">
            {filteredStations.length > 0 ? (
              filteredStations.map((station) => (
                <li key={station.id}>
                  <button
                    onClick={() => handleSelect(station)}
                    className="w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-600 focus:outline-none focus:bg-gray-100 dark:focus:bg-gray-600 transition-colors"
                    role="option"
                    aria-selected={selectedStation?.id === station.id}
                  >
                    <div className="font-medium text-gray-900 dark:text-white">
                      {station.name}
                    </div>
                    <div className="flex gap-1 mt-1">
                      {station.lines.map((line) => (
                        <span
                          key={line}
                          className={`text-xs px-2 py-0.5 rounded-full font-medium ${getLineColor(line)}`}
                        >
                          {line.charAt(0).toUpperCase() + line.slice(1)}
                        </span>
                      ))}
                    </div>
                  </button>
                </li>
              ))
            ) : (
              <li className="px-4 py-3 text-gray-500 dark:text-gray-400 text-center">
                No stations found
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

// Helper function to get line color classes
const getLineColor = (line: string) => {
  const colors = {
    yellow: 'bg-yellow-400 text-gray-900',
    blue: 'bg-blue-500 text-white',
    red: 'bg-red-500 text-white',
    violet: 'bg-purple-600 text-white',
  };
  return colors[line as keyof typeof colors] || 'bg-gray-400 text-white';
};
