import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import { useApp } from '../AppContext';
import '../App.css';

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  
  const { products, loading, error } = useContext(ProductContext);
  const { addToCart, addToFavorites, isFavorite } = useApp();

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  const handleSearch = () => {
    if (searchTerm.trim() === '') {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }

    const results = products.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setSearchResults(results);
    setHasSearched(true);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setSearchResults([]);
    setHasSearched(false);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleAddToFavorites = (product) => {
    addToFavorites(product);
  };

  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Welcome To SecretOfBeauty </h1>
        <p>Discover Your Beauty Secrets With Our Premium Collection</p>
        
        {/* Search Bar in Home */}
        <div className="search-section" style={{ marginTop: '2rem' }}>
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Search all products..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button className="search-btn" onClick={handleSearch}>
               Search
            </button>
          </div>
        </div>
      </div>

      {/* Search Results Section */}
      {hasSearched && (
        <section className="search-results-section">
          <div className="search-results-header">
            <h2>Search Results ({searchResults.length})</h2>
            <button className="clear-search-btn" onClick={handleClearSearch}>
              ✕ Clear Search
            </button>
          </div>
          
          {searchResults.length === 0 ? (
            <p className="no-results">No products found matching "{searchTerm}" </p>
          ) : (
            <div className="products-grid">
              {searchResults.map(product => (
                <div key={product.id} className="product-card">
                  <img src={product.image} alt={product.name} />
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="category">{product.category}</p>
                    <p className="price">${product.price}</p>
                    <p className="stock">
                      {product.stock > 0 ? (
                        <span className="in-stock">✓ {product.stock} in stock</span>
                      ) : (
                        <span className="out-of-stock">✗ Out of stock</span>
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
                      {isFavorite(product.id) ? '❤️ In Favorites' : '🤍 Add to Favorites'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Categories Section - Show only when not searching */}
      {!hasSearched && (
        <div className="categories-section">
          <h2>Shop by Category</h2>
          <div className="categories-grid">
            
            <Link to="/makeup" className="category-card makeup-card">
              <div className="category-icon">💄</div>
              <h3>Makeup</h3>
              <p>Lipsticks, Foundation, Eyeshadow & More</p>
              <button className="shop-btn">Shop Now →</button>
            </Link>

            <Link to="/skincare" className="category-card skincare-card">
              <div className="category-icon">🧴</div>
              <h3>Skin Care</h3>
              <p>Serums, Creams, Cleansers & More</p>
              <button className="shop-btn">Shop Now →</button>
            </Link>

            <Link to="/bodycare" className="category-card bodycare-card">
              <div className="category-icon">🛁</div>
              <h3>Body Care</h3>
              <p>Lotions, Scrubs, Oils & More</p>
              <button className="shop-btn">Shop Now →</button>
            </Link>

          </div>
        </div>
      )}
    </div>
  );
}

export default Home;