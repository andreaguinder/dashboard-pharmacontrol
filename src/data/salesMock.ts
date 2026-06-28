export interface DailySale {
  date: string;
  ventas: number;
  recetas: number;
}

export interface CategoryDistribution {
  name: string;
  value: number;
}

export const dailySalesMock: DailySale[] = [
  { date: '21/06', ventas: 34000, recetas: 12 },
  { date: '22/06', ventas: 42000, recetas: 19 },
  { date: '23/06', ventas: 39000, recetas: 15 },
  { date: '24/06', ventas: 51000, recetas: 22 },
  { date: '25/06', ventas: 48000, recetas: 18 },
  { date: '26/06', ventas: 62000, recetas: 26 },
  { date: '27/06', ventas: 45800, recetas: 14 },
];

export const categoryDataMock: CategoryDistribution[] = [
  { name: 'Medicamentos', value: 45 },
  { name: 'Dermocosmética', value: 30 },
  { name: 'Higiene y Cuidado', value: 15 },
  { name: 'Bienestar y Supl.', value: 10 },
];