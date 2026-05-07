import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CalculationRecord, FuelPreset, CarPreset } from '../types';

interface AppState {
  records: CalculationRecord[];
  fuelPresets: FuelPreset[];
  carPresets: CarPreset[];
  
  addRecord: (record: CalculationRecord) => void;
  deleteRecord: (id: string) => void;
  clearRecords: () => void;
  
  addFuelPreset: (preset: FuelPreset) => void;
  updateFuelPreset: (id: string, preset: Partial<FuelPreset>) => void;
  deleteFuelPreset: (id: string) => void;
  
  addCarPreset: (preset: CarPreset) => void;
  updateCarPreset: (id: string, preset: Partial<CarPreset>) => void;
  deleteCarPreset: (id: string) => void;
  
  clearAllData: () => void;
}

const defaultFuelPresets: FuelPreset[] = [
  { id: '1', name: '92号汽油', price: 7.5 },
  { id: '2', name: '95号汽油', price: 8.0 },
  { id: '3', name: '98号汽油', price: 9.0 },
];

const defaultCarPresets: CarPreset[] = [
  { id: '1', name: '小型车', consumption: 7 },
  { id: '2', name: '紧凑型SUV', consumption: 9 },
  { id: '3', name: '中大型SUV', consumption: 12 },
];

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      records: [],
      fuelPresets: defaultFuelPresets,
      carPresets: defaultCarPresets,

      addRecord: (record) =>
        set((state) => ({
          records: [record, ...state.records],
        })),

      deleteRecord: (id) =>
        set((state) => ({
          records: state.records.filter((r) => r.id !== id),
        })),

      clearRecords: () => set({ records: [] }),

      addFuelPreset: (preset) =>
        set((state) => ({
          fuelPresets: [...state.fuelPresets, preset],
        })),

      updateFuelPreset: (id, preset) =>
        set((state) => ({
          fuelPresets: state.fuelPresets.map((p) =>
            p.id === id ? { ...p, ...preset } : p
          ),
        })),

      deleteFuelPreset: (id) =>
        set((state) => ({
          fuelPresets: state.fuelPresets.filter((p) => p.id !== id),
        })),

      addCarPreset: (preset) =>
        set((state) => ({
          carPresets: [...state.carPresets, preset],
        })),

      updateCarPreset: (id, preset) =>
        set((state) => ({
          carPresets: state.carPresets.map((c) =>
            c.id === id ? { ...c, ...preset } : c
          ),
        })),

      deleteCarPreset: (id) =>
        set((state) => ({
          carPresets: state.carPresets.filter((c) => c.id !== id),
        })),

      clearAllData: () =>
        set({
          records: [],
          fuelPresets: defaultFuelPresets,
          carPresets: defaultCarPresets,
        }),
    }),
    {
      name: 'driving-cost-storage',
    }
  )
);
