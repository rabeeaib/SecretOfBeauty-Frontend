import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import { orderService } from '../services/orderService';
import '../App.css';

function Cart() {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, getCartTotal, user } = useApp();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = getCartTotal();
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  const handleCheckout = async () => {
    if (!user) {
      alert('Please login to checkout! ');
      return;
    }

    if (cart.length === 0) {
      alert('Your cart is empty! ');
      return;
    }

    setIsCheckingOut(true);
    try {
      await orderService.createOrder(user.id);
      alert('Pending order created! \nYou can review and edit it in Orders page.');
      navigate('/orders');
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to create order! ');
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="cart-page">
      <div className="page-header">
        <h1>Shopping Cart</h1>
        <p>Review your items before creating order</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-state">
          <h2>Your cart is empty!</h2>
          <p>Add some beautiful products to your cart</p>
          <Link to="/" className="browse-btn">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            <h2>Cart Items ({cart.length})</h2>
            
            {cart.map(item => {
              const product = user ? item.product : item;
              const productId = user ? item.product.id : item.id;
              
              return (
                <div key={item.id} className="cart-item">
                  <img src={product.image} alt={product.name} className="cart-item-image" />
                  
                  <div className="cart-item-details">
                    <h3>{product.name}</h3>
                    <p className="cart-item-category">{product.category.toUpperCase()}</p>
                    <p className="cart-item-price">${product.price}</p>
                  </div>

                  <div className="cart-item-actions">
                    <div className="quantity-controls">
                      <button 
                        onClick={() => updateQuantity(productId, item.quantity - 1)}
                        className="quantity-btn"
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(productId, item.quantity + 1)}
                        className="quantity-btn"
                      >
                        +
                      </button>
                    </div>
                    
                    <p className="item-total">${(product.price * item.quantity).toFixed(2)}</p>
                    
                    <button 
                      onClick={() => removeFromCart(productId)}
                      className="remove-btn"
                    >
                      Remove ✕
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span>Shipping:</span>
              <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
            </div>
            
            <div className="summary-row total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button 
              className="checkout-btn"
              onClick={handleCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? 'Creating Order...' : 'Create Pending Order '}
            </button>

            <Link to="/" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;