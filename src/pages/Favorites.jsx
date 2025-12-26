import React from 'react';
import { useApp } from '../AppContext';
import { Link } from 'react-router-dom';
import '../App.css';

function Favorites() {
  const { favorites, removeFromFavorites, addToCart, user } = useApp();

  return (
    <div className="cart-page">
      <div className="page-header">
        <h1>My Favorites </h1>
        <p>Your saved beauty essentials</p>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <h2>No favorites yet!</h2>
          <p>Start adding products you love</p>
          <Link to="/" className="browse-btn">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            <h2>Favorites ({favorites.length})</h2>
            
            {favorites.map(item => {
              const product = user ? item.product : item;
              const favoriteId = user ? item.id : product.id;
              
              return (
                <div key={favoriteId} className="cart-item">
                  <img src={product.image} alt={product.name} className="cart-item-image" />
                  
                  <div className="cart-item-details">
                    <h3>{product.name}</h3>
                    <p className="cart-item-category">{product.category.toUpperCase()}</p>
                    <p className="cart-item-price">${product.price}</p>
                  </div>

                  <div className="cart-item-actions">
                    <button 
                      onClick={() => addToCart(product)}
                      className="add-to-cart-btn"
                    >
                      Add to Cart
                    </button>
                    
                    <button 
                      onClick={() => removeFromFavorites(product.id)}
                      className="remove-btn"
                    >
                      Remove ✕
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default Favorites;