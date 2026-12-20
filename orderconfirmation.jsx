import React from 'react';
import { useLocation, Link } from 'react-router-dom';
function OrderConfirmation() {
  const location = useLocation();
  const order = location.state?.order;
  return (
    <div>
      <h1> Order Confirmed!</h1>
      <p>Thank you for shopping with us.</p>
      {order && (
        <>
          <h3>Order Details</h3>
          <p>Order ID: {order.id}</p>
          <p>Total Amount: Rs. {order.total}</p>
          <p>Status: {order.status}</p>
        </>
      )}
      <Link to="/orders">View My Orders</Link>
    </div>
  );
}
export default OrderConfirmation;