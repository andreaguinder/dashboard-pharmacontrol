import { useState } from 'react';
import { Activity, Plus } from 'lucide-react';
import { usePharmacy } from './hooks/usePharmacy';
import { StatsGrid } from './components/features/Dashboard/StatsGrid';
import { SalesChart } from './components/features/Sales/SalesChart';
import { InventoryTable } from './components/features/Inventory/InventoryTable';
import { ThemeToggle } from './components/common/ThemeToggle';
import { AddProductModal } from './components/features/AddProduct/AddProductModal';

import type { ProductCategory } from './types/pharmacy';

export default function App() {

  const { 
    products, 
    stats, 
    loading, 
    updateStock, 
    togglePrescription, 
    deleteProduct,
    addProduct,
    updateProductDetails
  } = usePharmacy();

  // Estado local exclusivo para controlar si el modal se muestra o se oculta
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Lista de categorías para el formulario
  const categories: ProductCategory[] = [
    'Medicamentos',
    'Dermocosmética',
    'Higiene y Cuidado',
    'Bienestar y Suplementos'
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg-main)] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium text-[var(--text-secondary)]">Cargando sistema clínico...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] font-sans antialiased selection:bg-emerald-500/20">
      
      {/* Navbar */}
      <header className="bg-[var(--bg-card)] border-b border-[var(--border-color)] sticky top-0 z-50 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl border border-emerald-500/20">
              <Activity className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight">PharmaControl</h1>
              <p className="text-[10px] text-[var(--text-secondary)] font-medium uppercase tracking-wider">Módulo de Operaciones</p>
            </div>
          </div>

          {/* Botonera de agregar producto */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl shadow-xs shadow-emerald-500/10 active:scale-98 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Agregar Producto</span>
            </button>
            
            <ThemeToggle />
          </div>

        </div>
      </header>

      {/* Cuerpo Principal del Dashboard */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="mb-6">
          <h2 className="text-xl font-bold tracking-tight">Panel General</h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Información consolidada del estado del inventario y las ventas de la sucursal.
          </p>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          {/*  Bloque de Tarjetas de Métricas */}
          <StatsGrid stats={stats} />

          {/*  Bloque de Recharts */}
          <SalesChart />

          {/*  Bloque Operativo Tabla de Inventario */}
          <InventoryTable 
            products={products}
            onUpdateStock={updateStock}
            onTogglePrescription={togglePrescription}
            onDeleteProduct={deleteProduct}
            onUpdateProductDetails={updateProductDetails}
          />
        </div>
      </main>


      <AddProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddProduct={addProduct}
        categories={categories}
      />
    </div>
  );
}