import React, { useState, useContext } from 'react';
import { ProductContext } from '../context/ProductContext';
import { useApp } from '../AppContext';
import '../App.css';

function BodyCare() {
  const [searchTerm, setSearchTerm] = useState('');
  const { addToFavorites, isFavorite, addToCart } = useApp();
  const { getProductsByCategory, loading, error } = useContext(ProductContext);
  
  const bodycareProducts = getProductsByCategory('bodycare');
  
  const filteredProducts = searchTerm.trim() === '' 
    ? bodycareProducts 
    : bodycareProducts.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  const handleAddToFavorites = (product) => {
    addToFavorites(product);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <div className="category-page">
      <div className="page-header">
        <h1>Bodycare Collection</h1>
        <p>Pamper yourself from head to toe</p>
      </div>

      <div className="search-section">
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Search bodycare products..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-btn">Search</button>
        </div>
      </div>

      <section className="products-section">
        <h2>All Bodycare Products</h2>
        
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="category">{product.category}</p>
                <p className="price">${product.price}</p>
                <p className="stock">
                  {product.stock > 0 ? (
                    <span className="in-stock">In stock</span>
                  ) : (
                    <span className="out-of-stock">Out of stock</span>
                  )}
                </p>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>
                <button 
                  className={`add-to-favorites-btn ${isFavorite(product.id) ? 'already-favorite' : ''}`}
                  onClick={() => handleAddToFavorites(product)}
                  disabled={isFavorite(product.id)}
                >
                  {isFavorite(product.id) ? ' In Favorites' : ' Add to Favorites'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default BodyCare;