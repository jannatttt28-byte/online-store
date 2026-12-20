import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(
          'http://localhost:5000/orders',
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          }
        );

        setOrders(response.data);
      } catch (err) {
        setError(
          err.response?.data?.error || 'Unable to load orders'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <p>Loading orders...</p>;
  }

  return (
  <div className="page-container">
    <h1>My Orders</h1>

      {error && <p>{error}</p>}

      {orders.length === 0 ? (
        <p>You have no previous orders.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id}>
            <h3>Order #{order.id}</h3>
            <p>Total Amount: Rs. {order.total}</p>
            <p>Status: {order.status}</p>
            <p>
              Date: {new Date(order.created_at).toLocaleDateString()}
            </p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;