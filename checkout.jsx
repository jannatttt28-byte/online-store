import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { fetchCart } from '../store/cartSlice';

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cartItems, loading } = useSelector(
    (state) => state.cart
  );

  const [paymentLoading, setPaymentLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.subtotal),
    0
  );

  const handlePayment = async () => {
    try {
      setPaymentLoading(true);
      setMessage('');

      // Mock payment
      const paymentSuccessful = true;

      if (paymentSuccessful) {
        const response = await axios.post(
          'http://localhost:5000/orders',
          {},
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          }
        );

        navigate('/order-confirmation', {
          state: { order: response.data.order },
        });
      }
    } catch (error) {
      setMessage(
        error.response?.data?.error || 'Payment failed'
      );
    } finally {
      setPaymentLoading(false);
    }
  };

  if (loading) {
    return <p>Loading checkout...</p>;
  }

  return (
    <div>
      <h1>Checkout</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div key={item.id}>
              <p>{item.name}</p>
              <p>Quantity: {item.quantity}</p>
              <p>Subtotal: Rs. {item.subtotal}</p>
            </div>
          ))}

          <h2>Total: Rs. {total}</h2>

          <button
            onClick={handlePayment}
            disabled={paymentLoading}
          >
            {paymentLoading ? 'Processing...' : 'Pay Now'}
          </button>
        </>
      )}

      {message && <p>{message}</p>}
    </div>
  );
}

export default Checkout;