import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
function Dashboard() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
    window.location.reload();
  };
  return (
  <div className="page-container">
    <h1>My Dashboard</h1>
      <p>Welcome to your account!</p>

      <h2>Quick Links</h2>

      <div>
        <button onClick={() => navigate('/products')}>
          Browse Products
        </button>
        <button onClick={() => navigate('/cart')}>My Cart </button>
        <button onClick={() => navigate('/orders')}>
          My Orders
        </button>
      </div>
      <p>
        <Link to="/">Back to Home</Link>
      </p>
      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;