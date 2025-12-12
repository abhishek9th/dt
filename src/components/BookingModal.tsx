// Booking modal (frontend only - no real booking)
import { X, CheckCircle, Train as TrainIcon } from 'lucide-react';
import { Train, MetroLine } from '../types';
import { useEffect } from 'react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  train: Train | null;
  coachId: number | null;
}

export const BookingModal = ({ isOpen, onClose, train, coachId }: BookingModalProps) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);

  if (!isOpen || !train || coachId === null) return null;

  const getLineName = (line: MetroLine) => {
    return line.charAt(0).toUpperCase() + line.slice(1);
  };

  const getLineColor = (line: MetroLine) => {
    const colors = {
      yellow: 'text-yellow-600 dark:text-yellow-400',
      blue: 'text-blue-600 dark:text-blue-400',
      red: 'text-red-600 dark:text-red-400',
      violet: 'text-purple-600 dark:text-purple-400',
    };
    return colors[line];
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 id="modal-title" className="text-lg font-semibold text-gray-900 dark:text-white">
                Booking Confirmed
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Demo Mode</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Train ID</span>
              <span className="font-semibold text-gray-900 dark:text-white font-mono">
                {train.trainId}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Line</span>
              <span className={`font-semibold ${getLineColor(train.line)}`}>
                {getLineName(train.line)} Line
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Recommended Coach</span>
              <span className="font-semibold text-teal-600 dark:text-teal-400">
                Coach {coachId}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Vacancy</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {train.coaches.find(c => c.id === coachId)?.vacancy}%
              </span>
            </div>
          </div>

          <div className="bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800 rounded-lg p-4">
            <div className="flex gap-3">
              <TrainIcon className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-gray-700 dark:text-gray-300">
                <p className="font-medium mb-1">Booking Confirmed!</p>
                <p className="text-gray-600 dark:text-gray-400">
                  This is a demo prototype. In a real application, your booking would be processed
                  and you'd receive a digital ticket.
                </p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full px-4 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
        >
          Close
        </button>
      </div>
    </div>
  );
};
