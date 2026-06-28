import { useState } from 'react';
import type { ChangeEvent } from 'react'; 
import { X } from 'lucide-react';
import type { Product, ProductCategory } from '../../../types/pharmacy';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (product: Omit<Product, 'id' | 'status'>) => void;
  categories: ProductCategory[];
}

interface FormState {
  name: string;
  laboratory: string;
  activeIngredient: string;
  category: ProductCategory;
  price: string;
  stock: string;
  minStockAlert: string;
  expirationDate: string;
  requiresPrescription: boolean;
}

export function AddProductModal({ isOpen, onClose, onAddProduct, categories }: AddProductModalProps) {
  const defaultCategory = categories.filter(cat => (cat as string) !== 'Todas')[0] || 'Medicamentos';

  const initialFormState: FormState = {
    name: '',
    laboratory: '',
    activeIngredient: '',
    category: defaultCategory as ProductCategory,
    price: '',
    stock: '',
    minStockAlert: '10',
    expirationDate: '', 
    requiresPrescription: false,
  };

  const [form, setForm] = useState<FormState>(initialFormState);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    const { name, value } = e.target;
    setForm(prev => ({ 
      ...prev, 
      [name]: value as ProductCategory 
    }));
  };

  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setForm(prev => ({ ...prev, requiresPrescription: e.target.checked }));
  };

  const handleSubmit = (e: React.SyntheticEvent): void => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim() || !form.laboratory.trim()) {
      setError('El nombre y el laboratorio son campos obligatorios.');
      return;
    }

    const parsedPrice = parseFloat(form.price);
    const parsedStock = parseInt(form.stock, 10);
    const parsedMinStock = parseInt(form.minStockAlert, 10);

    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setError('El precio debe ser un número mayor a cero.');
      return;
    }

    if (isNaN(parsedStock) || parsedStock < 0) {
      setError('El stock no puede ser un número negativo.');
      return;
    }

    if (isNaN(parsedMinStock) || parsedMinStock < 0) {
      setError('La alerta de stock mínimo no puede ser negativa.');
      return;
    }

    if (!form.expirationDate) {
      setError('Debe ingresar una fecha de vencimiento válida.');
      return;
    }


    onAddProduct({
      name: form.name.trim(),
      laboratory: form.laboratory.trim(),
      activeIngredient: form.activeIngredient.trim() || undefined,
      category: form.category,
      price: parsedPrice,
      stock: parsedStock,
      requiresPrescription: form.requiresPrescription,
      minStockAlert: parsedMinStock, 
      expirationDate: form.expirationDate, 
    });

    setForm(initialFormState);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs" onClick={onClose} />

      <div className="relative bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl w-full max-w-md overflow-hidden shadow-xl z-10">
        <div className="p-5 border-b border-[var(--border-color)] flex items-center justify-between">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">Ingresar Nuevo Producto</h3>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">Carga de stock al catálogo.</p>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-[var(--text-primary)] rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-semibold">
              ⚠️ {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Nombre comercial *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleInputChange}
              placeholder="Ej: Ibuprofeno 600mg"
              className="w-full px-3 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-primary)] focus:outline-hidden focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Laboratorio *</label>
              <input
                type="text"
                name="laboratory"
                value={form.laboratory}
                onChange={handleInputChange}
                placeholder="Ej: Bayer"
                className="w-full px-3 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-primary)] focus:outline-hidden focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Monodroga</label>
              <input
                type="text"
                name="activeIngredient"
                value={form.activeIngredient}
                onChange={handleInputChange}
                placeholder="Ej: Paracetamol"
                className="w-full px-3 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-primary)] focus:outline-hidden focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Categoría</label>
            <select
              name="category"
              value={form.category}
              onChange={handleInputChange}
              className="w-full px-3 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-primary)] cursor-pointer"
            >
              {categories.filter(cat => (cat as string) !== 'Todas').map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Precio (ARS) *</label>
              <input
                type="number"
                name="price"
                step="0.01"
                value={form.price}
                onChange={handleInputChange}
                placeholder="0.00"
                className="w-full px-3 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-primary)] focus:outline-hidden focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Stock Inicial *</label>
              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={handleInputChange}
                placeholder="0"
                className="w-full px-3 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-primary)] focus:outline-hidden focus:border-emerald-500"
              />
            </div>
          </div>


          <div className="grid grid-cols-2 gap-3 border-t border-[var(--border-color)] pt-3 mt-1">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Alerta Stock Mín. *</label>
              <input
                type="number"
                name="minStockAlert"
                value={form.minStockAlert}
                onChange={handleInputChange}
                placeholder="10"
                className="w-full px-3 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-primary)] focus:outline-hidden focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Vencimiento *</label>
              <input
                type="date"
                name="expirationDate"
                value={form.expirationDate}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-primary)] focus:outline-hidden focus:border-emerald-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/30 border border-[var(--border-color)] mt-1">
            <input
              type="checkbox"
              id="requiresPrescription"
              checked={form.requiresPrescription}
              onChange={handleCheckboxChange}
              className="w-4 h-4 text-emerald-500 border-[var(--border-color)] rounded-md accent-emerald-500 cursor-pointer"
            />
            <label htmlFor="requiresPrescription" className="text-xs font-medium text-[var(--text-primary)] cursor-pointer select-none">
              Este medicamento requiere receta archivada.
            </label>
          </div>

          <div className="flex justify-end gap-2.5 mt-2 border-t border-[var(--border-color)] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] border border-[var(--border-color)] hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-emerald-500 hover:bg-emerald-600 rounded-xl shadow-xs cursor-pointer"
            >
              Guardar en Stock
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}