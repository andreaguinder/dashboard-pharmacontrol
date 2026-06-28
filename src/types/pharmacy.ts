export type ProductCategory = 'Medicamentos' | 'Dermocosmética' | 'Bienestar y Suplementos' | 'Higiene y Cuidado';

export type StockStatus = 'Normal' | 'Stock Bajo' | 'Sin Stock' | 'Vencido';

export interface Product {
  id: string;
  name: string;
  laboratory: string;             
  category: ProductCategory;
  price: number;
  stock: number;
  minStockAlert: number;          
  requiresPrescription: boolean; 
  expirationDate: string;       
  activeIngredient?: string;     
  status: StockStatus;
}

export interface DashboardStats {
  totalProducts: number;
  lowStockCount: number;
  requiresPrescriptionCount: number;
  totalSalesToday: number;
}