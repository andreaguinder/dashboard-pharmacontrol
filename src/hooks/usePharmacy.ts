import { useState, useEffect } from 'react';
import type { Product, DashboardStats } from '../types/pharmacy';
import { productsMock } from '../data/productsMock';

export function usePharmacy() {
  // Estado principal de productos
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Al montar el componente, buscamos si hay datos en LocalStorage o cargamos los mocks
  useEffect(() => {
    const savedProducts = localStorage.getItem('pharma_inventory');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(productsMock);
      localStorage.setItem('pharma_inventory', JSON.stringify(productsMock));
    }
    setLoading(false);
  }, []);

  // Función auxiliar para persistir datos cuando cambie el estado
  const saveToStorage = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('pharma_inventory', JSON.stringify(newProducts));
  };

  //  CÁLCULO DE MÉTRICAS EN TIEMPO REAL (Derivado del estado)
  const stats: DashboardStats = {
    totalProducts: products.length,
    lowStockCount: products.filter(p => p.status === 'Stock Bajo' || p.status === 'Sin Stock').length,
    requiresPrescriptionCount: products.filter(p => p.requiresPrescription).length,
    // Dejamos un valor fijo o simulado para las ventas monetarias por ahora
    totalSalesToday: 45800.00, 
  };

  //  ACCIONES DEL DASHBOARD
  
  // Agregar un producto al inventario
  const addProduct = (newProductData: Omit<Product, 'id' | 'status'>) => {
    // Calculamos el estado dinámico inicial basándonos en las reglas de negocio
    let status: Product['status'] = 'Normal';
    if (newProductData.stock === 0) {
      status = 'Sin Stock';
    } else if (newProductData.stock <= newProductData.minStockAlert) {
      status = 'Stock Bajo';
    }

    // Armamos el objeto completo inyectando un id único basado en timestamp
    const completeProduct: Product = {
      ...newProductData,
      id: `prod_${Date.now()}`,
      status
    };

    // Al ponerlo primero (completeProduct, ...products), aparece arriba de todo en la tabla
    const updated = [completeProduct, ...products];
    saveToStorage(updated);
  };

  // Actualizar el stock directamente desde la tabla (Edición rápida)
  const updateStock = (productId: string, newStock: number) => {
    const updated = products.map((product): Product => {
      if (product.id === productId) {
        // Lógica dinámica para calcular el nuevo estado de stock
        let status = product.status;
        if (newStock === 0) status = 'Sin Stock';
        else if (newStock <= product.minStockAlert) status = 'Stock Bajo';
        else status = 'Normal';

        return { ...product, stock: newStock, status };
      }
      return product;
    });
    saveToStorage(updated);
  };

  // Cambiar si un producto requiere receta o no
  const togglePrescription = (productId: string) => {
    const updated = products.map((product): Product => 
      product.id === productId 
        ? { ...product, requiresPrescription: !product.requiresPrescription }
        : product
    );
    saveToStorage(updated);
  };

  // Eliminar producto
  const deleteProduct = (productId: string) => {
    const updated = products.filter(p => p.id !== productId);
    saveToStorage(updated);
  };

  const updateProductDetails = (id: string, updates: { price: number; stock: number }) => {
  setProducts(prevProducts =>
    prevProducts.map(p => {
      if (p.id === id) {
        // Recalculamos el status en base al nuevo stock ingresado manualmente
        let newStatus = p.status;
        if (updates.stock === 0) newStatus = 'Sin Stock';
        else if (updates.stock <= p.minStockAlert) newStatus = 'Stock Bajo';
        else newStatus = 'Normal';

        return { ...p, ...updates, status: newStatus };
      }
      return p;
    })
  );
};

  return {
    products,
    stats,
    loading,
    updateStock,
    togglePrescription,
    deleteProduct,
    addProduct,
    updateProductDetails 
  };
}