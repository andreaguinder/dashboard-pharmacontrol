import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Plus, Minus, Trash2, ShieldCheck, ShieldAlert, Search, Filter, Edit2, Check, X } from 'lucide-react';
import type { Product, StockStatus } from '../../../types/pharmacy';
import { ConfirmationModal } from '../../common/ConfirmationModal';

interface InventoryTableProps {
  products: Product[];
  onUpdateStock: (id: string, newStock: number) => void;
  onTogglePrescription: (id: string) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateProductDetails: (id: string, updates: { price: number; stock: number }) => void; // prop para guardar cambios manuales
}

// Interfaz para controlar qué producto se está editando en línea
interface EditingState {
  id: string;
  price: string;
  stock: string;
}

export function InventoryTable({
  products,
  onUpdateStock,
  onTogglePrescription,
  onDeleteProduct,
  onUpdateProductDetails,
}: InventoryTableProps) {

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [selectedCondition, setSelectedCondition] = useState<string>('Todos');
  const [selectedStatus, setSelectedStatus] = useState<string>('Todos');
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  
  // Estado para el modo edición en línea
  const [editingProduct, setEditingProduct] = useState<EditingState | null>(null);

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setSelectedCategory(e.target.value);
  };

  const handleConditionChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setSelectedCondition(e.target.value);
  };

  const handleStatusChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setSelectedStatus(e.target.value);
  };

  // Helper para resolver el estado real (incluyendo vencimiento dinámico)
  const getActualStatus = (product: Product): StockStatus | 'Vencido' => {
    if (product.expirationDate) {
      const expiry = new Date(product.expirationDate);
      const today = new Date();
      if (expiry < today) return 'Vencido';
    }
    return product.status;
  };

  const filteredProducts = products.filter((product: Product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.activeIngredient?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
      product.laboratory.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'Todas' || product.category === selectedCategory;

    const matchesCondition =
      selectedCondition === 'Todos' ||
      (selectedCondition === 'Bajo Receta' && product.requiresPrescription) ||
      (selectedCondition === 'Venta Libre' && !product.requiresPrescription);

    //  Filtrado dinámico por estado real calculado
    const actualStatus = getActualStatus(product);
    const matchesStatus = selectedStatus === 'Todos' || actualStatus === selectedStatus;

    return matchesSearch && matchesCategory && matchesCondition && matchesStatus;
  });

  const categories: string[] = ['Todas', ...Array.from(new Set(products.map(p => p.category)))];

  // Funciones de control para la edición en línea
  const startEditing = (product: Product) => {
    setEditingProduct({
      id: product.id,
      price: product.price.toString(),
      stock: product.stock.toString()
    });
  };

  const saveInlineEdit = (id: string) => {
    if (!editingProduct) return;
    const newPrice = parseFloat(editingProduct.price);
    const newStock = parseInt(editingProduct.stock, 10);

    if (isNaN(newPrice) || newPrice < 0 || isNaN(newStock) || newStock < 0) {
      alert("Por favor ingresá valores numéricos válidos y positivos.");
      return;
    }

    onUpdateProductDetails(id, { price: newPrice, stock: newStock });
    setEditingProduct(null);
  };

  const renderStatusBadge = (product: Product) => {
    const baseClasses = "px-2.5 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border";
    const currentStatus = getActualStatus(product);

    switch (currentStatus) {
      case 'Normal':
        return (
          <span className={`${baseClasses} bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20`}>
            ● Stock Ok
          </span>
        );
      case 'Stock Bajo':
        return (
          <span className={`${baseClasses} bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20`}>
            ▲ Stock Bajo
          </span>
        );
      case 'Sin Stock':
        return (
          <span className={`${baseClasses} bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20`}>
            ■ Sin Stock
          </span>
        );
      case 'Vencido':
        return (
          <span className={`${baseClasses} bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20`}>
            ✖ Vencido
          </span>
        );
    }
  };

  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-xs transition-colors duration-200">

      {/* Encabezado */}
      <div className="p-5 border-b border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold">Listado de Inventario</h3>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">Control de stock y recetas en tiempo real.</p>
        </div>

        <div className="text-xs font-mono text-[var(--text-secondary)] bg-slate-50 dark:bg-slate-800/50 px-2.5 py-1 rounded-md border border-[var(--border-color)] self-start sm:self-center">
          Resultados: <span className="font-bold text-[var(--text-primary)]">{filteredProducts.length}</span> / {products.length}
        </div>
      </div>

      {/* Filtros */}
      <div className="p-4 bg-slate-50/50 dark:bg-slate-800/20 border-b border-[var(--border-color)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="lg:col-span-2 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar producto o componente..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full pl-9 pr-4 py-1.5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-sm focus:outline-hidden focus:border-emerald-500 transition-all placeholder:text-slate-400"
          />
        </div>

        <div className="relative">
          <Filter className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
            className="w-full pl-8 pr-3 py-1.5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-sm focus:outline-hidden focus:border-emerald-500 transition-all text-[var(--text-secondary)] appearance-none cursor-pointer"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="relative">
          <Filter className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            value={selectedCondition}
            onChange={handleConditionChange}
            className="w-full pl-8 pr-3 py-1.5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-sm focus:outline-hidden focus:border-emerald-500 transition-all text-[var(--text-secondary)] appearance-none cursor-pointer"
          >
            <option value="Todos">Todos (Condición)</option>
            <option value="Bajo Receta">Bajo Receta</option>
            <option value="Venta Libre">Venta Libre</option>
          </select>
        </div>

        <div className="relative">
          <Filter className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            value={selectedStatus}
            onChange={handleStatusChange}
            className="w-full pl-8 pr-3 py-1.5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-sm focus:outline-hidden focus:border-emerald-500 transition-all text-[var(--text-secondary)] appearance-none cursor-pointer"
          >
            <option value="Todos">Todos (Estados)</option>
            <option value="Normal">Stock Ok</option>
            <option value="Stock Bajo">Stock Bajo</option>
            <option value="Sin Stock">Sin Stock</option>
            <option value="Vencido">Vencidos ✖</option>
          </select>
        </div>
      </div>

      {/*  VISTA MOBILE */}
      <div className="block md:hidden divide-y divide-[var(--border-color)]">
        {filteredProducts.map((product) => {
          const isCurrentEditing = editingProduct?.id === product.id;
          return (
            <div key={product.id} className="p-4 flex flex-col gap-3.5 hover:bg-slate-50/30 dark:hover:bg-slate-800/10 transition-colors">
              
              <div className="flex justify-between items-start gap-2">
                <div>
                  <div className="font-bold text-[var(--text-primary)] text-sm">{product.name}</div>
                  <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                    {product.laboratory} {product.activeIngredient && `| ${product.activeIngredient}`}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {!isCurrentEditing ? (
                    <button
                      onClick={() => startEditing(product)}
                      className="p-2 text-slate-400 hover:text-amber-500 hover:bg-amber-500/10 rounded-lg transition-all"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setEditingProduct(null)}
                      className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => setProductToDelete(product)}
                    className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 items-center text-xs">
                <span className="bg-[var(--border-color)]/50 text-[var(--text-primary)] px-2.5 py-0.5 rounded-md font-medium text-xs border border-[var(--border-color)]/30">
                  {product.category}
                </span>
                {renderStatusBadge(product)}

                <button
                  onClick={() => onTogglePrescription(product.id)}
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md border transition-all ${
                    product.requiresPrescription
                      ? 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20'
                      : 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20'
                  }`}
                >
                  {product.requiresPrescription ? 'Bajo Receta' : 'Venta Libre'}
                </button>
              </div>

              {/* Contenedor de Precio e Inputs en Mobile */}
              <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-800/30 p-2.5 rounded-xl border border-[var(--border-color)]">
                {isCurrentEditing ? (
                  <div className="flex items-center gap-2 w-full justify-between">
                    <div className="flex items-center gap-1.5 max-w-[45%]">
                      <span className="text-xs text-[var(--text-secondary)]">$</span>
                      <input
                        type="number"
                        value={editingProduct.price}
                        onChange={(e) => setEditingProduct(prev => prev ? { ...prev, price: e.target.value } : null)}
                        className="w-full px-2 py-1 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg text-xs"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 max-w-[35%]">
                      <span className="text-xs text-[var(--text-secondary)]">Stk:</span>
                      <input
                        type="number"
                        value={editingProduct.stock}
                        onChange={(e) => setEditingProduct(prev => prev ? { ...prev, stock: e.target.value } : null)}
                        className="w-full px-2 py-1 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg text-xs font-mono"
                      />
                    </div>
                    <button
                      onClick={() => saveInlineEdit(product.id)}
                      className="p-1.5 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="font-semibold text-sm text-[var(--text-primary)]">
                      {new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(product.price)}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateStock(product.id, Math.max(0, product.stock - 1))}
                        className="p-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] disabled:opacity-40"
                        disabled={product.stock === 0}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono font-bold text-sm w-6 text-center">
                        {product.stock}
                      </span>
                      <button
                        onClick={() => onUpdateStock(product.id, product.stock + 1)}
                        className="p-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* DESKTOP */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/40 text-[var(--text-secondary)] text-xs font-semibold uppercase tracking-wider border-b border-[var(--border-color)]">
              <th className="py-3.5 px-5">Producto / Laboratorio</th>
              <th className="py-3.5 px-5">Categoría</th>
              <th className="py-3.5 px-5">Precio</th>
              <th className="py-3.5 px-5">Estado</th>
              <th className="py-3.5 px-5 text-center">Stock</th>
              <th className="py-3.5 px-5">Condición</th>
              <th className="py-3.5 px-5 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-color)] text-sm">
            {filteredProducts.map((product) => {
              const isCurrentEditing = editingProduct?.id === product.id;
              return (
                <tr key={product.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors duration-150">
                  <td className="py-4 px-5">
                    <div className="font-semibold text-[var(--text-primary)]">{product.name}</div>
                    <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                      {product.laboratory} {product.activeIngredient && `| ${product.activeIngredient}`}
                    </div>
                  </td>
                  <td className="py-4 px-5">
                    <span className="bg-[var(--border-color)]/50 text-[var(--text-primary)] px-2.5 py-0.5 rounded-md font-medium text-xs border border-[var(--border-color)]/30">
                      {product.category}
                    </span>
                  </td>
                  
                  {/* Celda de Precio Editable */}
                  <td className="py-4 px-5 font-semibold text-sm text-[var(--text-primary)]">
                    {isCurrentEditing ? (
                      <div className="flex items-center gap-1 max-w-[110px]">
                        <span className="text-xs text-slate-400">$</span>
                        <input
                          type="number"
                          step="0.01"
                          value={editingProduct.price}
                          onChange={(e) => setEditingProduct(prev => prev ? { ...prev, price: e.target.value } : null)}
                          className="w-full px-2 py-1 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg text-sm font-semibold focus:border-emerald-500 focus:outline-hidden"
                        />
                      </div>
                    ) : (
                      new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(product.price)
                    )}
                  </td>

                  <td className="py-4 px-5">{renderStatusBadge(product)}</td>
                  
                  {/* Celda de Stock Editable */}
                  <td className="py-4 px-5">
                    <div className="flex items-center justify-center gap-2.5">
                      {isCurrentEditing ? (
                        <input
                          type="number"
                          value={editingProduct.stock}
                          onChange={(e) => setEditingProduct(prev => prev ? { ...prev, stock: e.target.value } : null)}
                          className="w-16 px-2 py-1 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg text-sm text-center font-mono focus:border-emerald-500 focus:outline-hidden"
                        />
                      ) : (
                        <>
                          <button
                            onClick={() => onUpdateStock(product.id, Math.max(0, product.stock - 1))}
                            className="p-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] disabled:opacity-50 cursor-pointer"
                            disabled={product.stock === 0}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono font-semibold text-base w-8 text-center">{product.stock}</span>
                          <button
                            onClick={() => onUpdateStock(product.id, product.stock + 1)}
                            className="p-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>

                  <td className="py-4 px-5">
                    <button
                      onClick={() => onTogglePrescription(product.id)}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md border transition-all duration-150 cursor-pointer ${
                        product.requiresPrescription
                          ? 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/30'
                          : 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30'
                      }`}
                    >
                      {product.requiresPrescription ? (
                        <><ShieldAlert className="w-3.5 h-3.5 text-teal-500" />Bajo Receta</>
                      ) : (
                        <><ShieldCheck className="w-3.5 h-3.5 text-sky-500" />Venta Libre</>
                      )}
                    </button>
                  </td>

                  {/* Columna Acciones Extendida con Guardar/Editar */}
                  <td className="py-4 px-5 text-right whitespace-nowrap">
                    {isCurrentEditing ? (
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => saveInlineEdit(product.id)}
                          className="p-2 text-emerald-500 hover:bg-emerald-500/10 rounded-xl transition-all cursor-pointer"
                          title="Guardar cambios"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditingProduct(null)}
                          className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all cursor-pointer"
                          title="Cancelar"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => startEditing(product)}
                          className="p-2 text-slate-400 hover:text-amber-500 hover:bg-amber-500/10 rounded-xl transition-all duration-150 cursor-pointer"
                          title="Editar precio y stock"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setProductToDelete(product)}
                          className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all duration-150 cursor-pointer"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 text-[var(--text-secondary)] font-medium text-sm">
          No se encontraron productos que coincidan.
        </div>
      )}

      <ConfirmationModal
        isOpen={productToDelete !== null}
        onClose={() => setProductToDelete(null)}
        onConfirm={() => {
          if (productToDelete) {
            onDeleteProduct(productToDelete.id);
            setProductToDelete(null);
          }
        }}
        title="¿Eliminar producto del catálogo?"
        message={`¿Estás seguro de que querés eliminar "${productToDelete?.name}"? Esta acción removerá el stock de forma permanente y no se puede deshacer.`}
        confirmText="Eliminar de Stock"
        cancelText="Cancelar"
        variant="danger"
      />

    </div>
  );
}