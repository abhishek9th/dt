// Main MetroEase application component
import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StationSelector } from './components/StationSelector';
import { LineTabs } from './components/LineTabs';
import { RouteSuggestion } from './components/RouteSuggestion';
import { TrainTimeline } from './components/TrainTimeline';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { stations, initialTrains } from './mockData';
import { Station, Train, MetroLine } from './types';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [fromStation, setFromStation] = useState<Station | null>(null);
  const [toStation, setToStation] = useState<Station | null>(null);
  const [selectedLine, setSelectedLine] = useState<MetroLine>('yellow');
  const [trains, setTrains] = useState(initialTrains);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedTrain, setSelectedTrain] = useState<Train | null>(null);
  const [selectedCoach, setSelectedCoach] = useState<number | null>(null);

  // Toggle dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Simulate real-time updates for ETAs and coach vacancies
  useEffect(() => {
    const interval = setInterval(() => {
      setTrains((prevTrains) => {
        const newTrains = { ...prevTrains };

        Object.keys(newTrains).forEach((lineKey) => {
          const line = lineKey as MetroLine;
          newTrains[line] = newTrains[line].map((train) => {
            // Decrease ETA by 3 seconds
            const newEta = Math.max(0, train.etaSeconds - 3);

            // Randomly update coach vacancies (simulate real-time changes)
            const updatedCoaches = train.coaches.map((coach) => {
              const change = Math.random() > 0.7 ? (Math.random() > 0.5 ? 2 : -2) : 0;
              const newVacancy = Math.max(15, Math.min(90, coach.vacancy + change));
              return { ...coach, vacancy: newVacancy };
            });

            return {
              ...train,
              etaSeconds: newEta,
              coaches: updatedCoaches,
            };
          });

          // Remove trains that have arrived (ETA = 0) and add new trains
          newTrains[line] = newTrains[line].filter((train) => train.etaSeconds > 0);

          // If we have fewer than 6 trains, add new ones
          while (newTrains[line].length < 6) {
            const lastTrain = newTrains[line][newTrains[line].length - 1];
            const lastEta = lastTrain?.etaSeconds || 0;
            const maxEta = Math.max(lastEta, ...newTrains[line].map((t) => t.etaSeconds));
            const newTrainNumber = 100 + Math.floor(Math.random() * 900);

            const coachCount = Math.random() > 0.5 ? 6 : 8;
            const coaches = Array.from({ length: coachCount }, (_, idx) => ({
              id: idx + 1,
              vacancy: Math.floor(Math.random() * 66) + 20, // 20-85%
            }));

            newTrains[line].push({
              trainId: `T-${line.toUpperCase().slice(0, 1)}${newTrainNumber}`,
              line,
              etaSeconds: maxEta + 240, // 4 minutes after the last train
              coaches,
            });
          }

          // Sort trains by ETA
          newTrains[line].sort((a, b) => a.etaSeconds - b.etaSeconds);

          // Keep only the first 6 trains
          newTrains[line] = newTrains[line].slice(0, 6);
        });

        return newTrains;
      });
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const handleBook = (train: Train, coachId: number) => {
    setSelectedTrain(train);
    setSelectedCoach(coachId);
    setBookingModalOpen(true);
  };

  return (
    <div className={`min-h-screen bg-[#f6f8fa] dark:bg-gray-900 transition-colors ${darkMode ? 'dark' : ''}`}>
      {/* Subtle metro map background */}
      <div className="fixed inset-0 opacity-[0.06] pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="metro-lines" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
              <line x1="0" y1="100" x2="200" y2="100" stroke="#fdd835" strokeWidth="3" />
              <line x1="100" y1="0" x2="100" y2="200" stroke="#1e90ff" strokeWidth="3" />
              <line x1="0" y1="0" x2="200" y2="200" stroke="#e53935" strokeWidth="2" />
              <line x1="200" y1="0" x2="0" y2="200" stroke="#7b1fa2" strokeWidth="2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#metro-lines)" />
        </svg>
      </div>

      <div className="relative">
        <Header darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} />

        <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {/* Station Selectors */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <StationSelector
              label="From"
              stations={stations}
              selectedStation={fromStation}
              onSelect={setFromStation}
              excludeStation={toStation}
            />
            <StationSelector
              label="To"
              stations={stations}
              selectedStation={toStation}
              onSelect={setToStation}
              excludeStation={fromStation}
            />
          </div>

          {/* Route Suggestion */}
          <div className="mb-8">
            <RouteSuggestion fromStation={fromStation} toStation={toStation} />
          </div>

          {/* Line Tabs */}
          <div className="mb-8">
            <LineTabs selectedLine={selectedLine} onSelectLine={setSelectedLine} />
          </div>

          {/* Train Timeline */}
          <TrainTimeline trains={trains[selectedLine]} onBook={handleBook} />
        </main>

        <Footer />

        {/* Booking Modal */}
        <BookingModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          train={selectedTrain}
          coachId={selectedCoach}
        />
      </div>
    </div>
  );
}

export default App;
