export interface CalculationRecord {
  id: string;
  date: string;
  distance: number;
  fuelConsumption: number;
  fuelPrice: number;
  isHighway: boolean;
  highwayFee: number;
  parkingFee: number;
  totalCost: number;
  fuelCost: number;
  notes: string;
}

export interface FuelPreset {
  id: string;
  name: string;
  price: number;
}

export interface CarPreset {
  id: string;
  name: string;
  consumption: number;
}

export interface CalculationInput {
  distance: number;
  fuelConsumption: number;
  fuelPrice: number;
  isHighway: boolean;
  highwayFee: number;
  parkingFee: number;
  notes: string;
}
