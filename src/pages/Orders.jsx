import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../AppContext';
import { orderService } from '../services/orderService';
import '../App.css';

function Orders() {
  const { user } = useApp();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (user) {
      loadOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

  const loadOrders = async () => {
    try {
      const userOrders = await orderService.getUserOrders(user.id);
      
      if (Array.isArray(userOrders)) {
        // Sort: TEMP orders first, then by date
        const sortedOrders = userOrders.sort((a, b) => {
          if (a.status === 'TEMP' && b.status !== 'TEMP') return -1;
          if (a.status !== 'TEMP' && b.status === 'TEMP') return 1;
          return new Date(b.orderDate) - new Date(a.orderDate);
        });
        setOrders(sortedOrders);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error('Error loading orders:', error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCompletePayment = async (orderId) => {
    if (!window.confirm('Complete payment for this order?')) {
      return;
    }

    setIsProcessing(true);
    try {
      await orderService.closePendingOrder(user.id);
      alert('Payment completed! ');
      loadOrders(); // Reload orders
    } catch (error) {
      console.error('Payment error:', error);
      alert('Failed to complete payment! ');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!user) {
    return (
      <div className="orders-page">
        <div className="empty-state">
          <h2>Please login to view your orders</h2>
          <Link to="/login" className="browse-btn">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  return (
    <div className="orders-page">
      <div className="page-header">
        <h1>My Orders </h1>
        <p>Track your beauty orders</p>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <h2>No orders yet!</h2>
          <p>Start shopping and your orders will appear here</p>
          <Link to="/" className="browse-btn">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="orders-container">
          {orders.map(order => (
            <div 
              key={order.id} 
              className={`order-card ${order.status === 'TEMP' ? 'pending-order' : ''}`}
              style={order.status === 'TEMP' ? {
                border: '3px solid #ff69b4',
                backgroundColor: '#fff0f5'
              } : {}}
            >
              <div className="order-header">
                <div>
                  <h3>
                    Order #{order.id}
                    {order.status === 'TEMP' && <span style={{ marginLeft: '10px', color: '#ff69b4', fontWeight: 'bold' }}> PENDING</span>}
                  </h3>
                  <p className="order-date">
                    {new Date(order.orderDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <div className="order-status">
                  <span className={`status-badge ${order.status.toLowerCase()}`}>
                    {order.status === 'TEMP' ? ' PENDING' : ' COMPLETED'}
                  </span>
                </div>
              </div>

              <div className="order-items">
                {order.orderItems && order.orderItems.map(item => (
                  <div key={item.id} className="order-item">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name}
                      style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
                    />
                    <div className="order-item-details">
                      <h4>{item.product.name}</h4>
                      <p>Quantity: {item.quantity}</p>
                      <p className="order-item-price">${item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              {order.shippingAddress && (
                <div style={{ 
                  marginTop: '15px', 
                  padding: '12px', 
                  backgroundColor: '#f8f9fa', 
                  borderRadius: '8px',
                  border: '1px solid #dee2e6'
                }}>
                  <strong style={{ color: '#495057' }}>📍 Shipping Address:</strong>
                  <p style={{ margin: '5px 0 0 0', color: '#6c757d' }}>{order.shippingAddress}</p>
                </div>
              )}

              <div className="order-total">
                <strong>Total: ${order.totalAmount.toFixed(2)}</strong>
              </div>

              {order.status === 'TEMP' && (
                <div style={{ marginTop: '15px' }}>
                  <button 
                    className="checkout-btn"
                    onClick={() => handleCompletePayment(order.id)}
                    disabled={isProcessing}
                    style={{ width: '100%' }}
                  >
                    {isProcessing ? 'Processing...' : ' Complete Payment'}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;