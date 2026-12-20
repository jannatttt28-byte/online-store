import React from 'react';
import { Link } from 'react-router-dom';
function Navbar() {
  return (
    <nav>
      <h2>My Online Store</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">Orders</Link>
      </div>
    </nav>
  );
}
export default Navbar;