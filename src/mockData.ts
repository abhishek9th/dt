// Mock data for MetroEase demo
import { Station, Train, MetroLine } from './types';

export const stations: Station[] = [
  { id: 'chandni-chowk', name: 'Chandni Chowk', lines: ['yellow'] },
  { id: 'rajiv-chowk', name: 'Rajiv Chowk', lines: ['yellow', 'blue'] },
  { id: 'central-secretariat', name: 'Central Secretariat', lines: ['yellow', 'violet'] },
  { id: 'kashmere-gate', name: 'Kashmere Gate', lines: ['red', 'yellow', 'violet'] },
  { id: 'anand-vihar', name: 'Anand Vihar', lines: ['blue'] },
  { id: 'dwarka-sector-21', name: 'Dwarka Sector 21', lines: ['blue'] },
  { id: 'mandi-house', name: 'Mandi House', lines: ['blue', 'violet'] },
];

// Generate random coach vacancy between min and max
const randomVacancy = (min: number = 20, max: number = 85) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

// Generate mock trains for a given line
export const generateMockTrains = (line: MetroLine, count: number = 6): Train[] => {
  const trains: Train[] = [];
  const baseETA = 120; // Start at 2 minutes

  for (let i = 0; i < count; i++) {
    const coachCount = Math.random() > 0.5 ? 6 : 8;
    const coaches = Array.from({ length: coachCount }, (_, idx) => ({
      id: idx + 1,
      vacancy: randomVacancy(),
    }));

    trains.push({
      trainId: `T-${line.toUpperCase().slice(0, 1)}${100 + i}`,
      line,
      etaSeconds: baseETA + (i * 240), // Trains every 4 minutes
      coaches,
    });
  }

  return trains;
};

// Initial mock trains data for all lines
export const initialTrains: Record<MetroLine, Train[]> = {
  yellow: generateMockTrains('yellow'),
  blue: generateMockTrains('blue'),
  red: generateMockTrains('red'),
  violet: generateMockTrains('violet'),
};

// Simple route finding logic (hardcoded rules)
export const findRoute = (from: Station | null, to: Station | null) => {
  if (!from || !to || from.id === to.id) {
    return null;
  }

  // Check if direct route exists
  const commonLines = from.lines.filter(line => to.lines.includes(line));

  if (commonLines.length > 0) {
    return {
      isDirect: true,
      message: `Direct: Board the ${commonLines[0].toUpperCase()} Line from ${from.name} to ${to.name}.`,
      line: commonLines[0],
    };
  }

  // Find interchange (simplified - just check Rajiv Chowk or Kashmere Gate)
  const interchangeStations = stations.filter(s =>
    s.lines.length > 1 &&
    from.lines.some(l => s.lines.includes(l)) &&
    to.lines.some(l => s.lines.includes(l))
  );

  if (interchangeStations.length > 0) {
    const interchange = interchangeStations[0];
    const firstLine = from.lines.find(l => interchange.lines.includes(l));
    const secondLine = to.lines.find(l => interchange.lines.includes(l));

    return {
      isDirect: false,
      message: `Board ${firstLine?.toUpperCase()} Line → Change at ${interchange.name} → Take ${secondLine?.toUpperCase()} Line.`,
      interchangeStation: interchange.name,
      line: firstLine,
      secondLine: secondLine,
    };
  }

  return {
    isDirect: false,
    message: 'Multiple interchanges required. Please check metro map for detailed route.',
  };
};
