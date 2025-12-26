import React, { createContext, useState, useEffect } from 'react';
import { productService } from '../services/productService';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await productService.getAllProducts();
        setProducts(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products by category
  const getProductsByCategory = (category) => {
    return products.filter(product => product.category.toLowerCase() === category.toLowerCase());
  };

  // Get product by ID
  const getProductById = (id) => {
    return products.find(product => product.id === parseInt(id));
  };

  return (
    <ProductContext.Provider value={{ 
      products, 
      loading, 
      error,
      getProductsByCategory, 
      getProductById 
    }}>
      {children}
    </ProductContext.Provider>
  );
};