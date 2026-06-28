import { Package, ShieldAlert, FileText, DollarSign } from 'lucide-react';

import type { DashboardStats } from '../../../types/pharmacy';

interface StatsGridProps {
  stats: DashboardStats;
}

export function StatsGrid({ stats }: StatsGridProps) {
  // Formateador de moneda local para los ingresos
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
    }).format(value);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-4">
      
      {/* Tarjeta Total Productos  */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-color)] p-5 rounded-2xl flex items-start gap-4 shadow-xs transition-all duration-200 hover:shadow-md">
        <div className="p-3 bg-sky-500/10 text-sky-600 dark:text-sky-400 rounded-xl border border-sky-500/20">
          <Package className="w-5 h-5" />
        </div>
        <div>
          <span className="text-xs font-medium text-[var(--text-secondary)]">Total Productos</span>
          <h3 className="text-2xl font-bold mt-0.5 tracking-tight">{stats.totalProducts}</h3>
          <p className="text-xs text-[var(--text-secondary)] mt-1">Items registrados en catálogo</p>
        </div>
      </div>

      {/* Tarjeta Alertas de Stock  */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-color)] p-5 rounded-2xl flex items-start gap-4 shadow-xs transition-all duration-200 hover:shadow-md">
        <div className={`p-3 rounded-xl border ${
          stats.lowStockCount > 0 
            ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' 
            : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
        }`}>
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div>
          <span className="text-xs font-medium text-[var(--text-secondary)]">Alertas de Stock</span>
          <h3 className="text-2xl font-bold mt-0.5 tracking-tight">{stats.lowStockCount}</h3>
          <p className={`text-xs mt-1 font-medium ${stats.lowStockCount > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
            {stats.lowStockCount > 0 ? 'Requieren reposición urgente' : 'Inventario optimizado'}
          </p>
        </div>
      </div>

      {/* Tarjeta Medicamentos Bajo Receta */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-color)] p-5 rounded-2xl flex items-start gap-4 shadow-xs transition-all duration-200 hover:shadow-md">
        <div className="p-3 bg-teal-500/10 text-teal-600 dark:text-teal-400 rounded-xl border border-teal-500/20">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <span className="text-xs font-medium text-[var(--text-secondary)]">Bajo Receta Archivada</span>
          <h3 className="text-2xl font-bold mt-0.5 tracking-tight">{stats.requiresPrescriptionCount}</h3>
          <p className="text-xs text-[var(--text-secondary)] mt-1">Medicamentos con control crítico</p>
        </div>
      </div>

      {/* Tarjeta Ingresos Estimados*/}
      <div className="bg-[var(--bg-card)] border border-[var(--border-color)] p-5 rounded-2xl flex items-start gap-4 shadow-xs transition-all duration-200 hover:shadow-md">
        <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl border border-emerald-500/20">
          <DollarSign className="w-5 h-5" />
        </div>
        <div>
          <span className="text-xs font-medium text-[var(--text-secondary)]">Ventas del Día</span>
          <h3 className="text-2xl font-bold mt-0.5 tracking-tight text-sky-600 dark:text-sky-400">
            {formatCurrency(stats.totalSalesToday)}
          </h3>
          <p className="text-xs text-sky-600 dark:text-sky-400/80 font-medium mt-1">↑ 8.2% vs ayer</p>
        </div>
      </div>

    </div>
  );
}