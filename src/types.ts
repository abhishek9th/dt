// Core type definitions for MetroEase

export type MetroLine = 'yellow' | 'blue' | 'red' | 'violet';

export interface Station {
  id: string;
  name: string;
  lines: MetroLine[];
}

export interface Coach {
  id: number;
  vacancy: number;
}

export interface Train {
  trainId: string;
  line: MetroLine;
  etaSeconds: number;
  coaches: Coach[];
}

export interface RouteInfo {
  isDirect: boolean;
  message: string;
  line?: MetroLine;
  interchangeStation?: string;
  secondLine?: MetroLine;
}
