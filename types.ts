
export enum MosquitoType {
  AedesAegypti = 'Ae. aegypti',
  AedesAlbopictus = 'Ae. albopictus',
  AnophelesArabiensis = 'An. arabiensis',
  AnophelesGambiae = 'An. gambiae',
}

export interface SensorData {
  timestamp: number;
  temperature: number;
  humidity: number;
}

export type MosquitoCounts = {
  [key in MosquitoType]: number;
};
