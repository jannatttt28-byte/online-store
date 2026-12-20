import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart, removeFromCart, updateQuantity } from '../store/cartSlice';
import { useNavigate } from 'react-router-dom';
function Cart() {
  const dispatch = useDispatch();
const navigate = useNavigate();
  const { cartItems, loading, error } = useSelector(
    (state) => state.cart
  );

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.subtotal),
    0
  );

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId));
  };
const handleUpdate = (productId, quantity) => {
  if (quantity >= 1) {
    dispatch(updateQuantity({ productId, quantity }));
  }
};
  if (loading) {
    return <p>Loading cart...</p>;
  }

 return (
  <div className="page-container">
    <h1>My Cart</h1>

      {error && <p>Error: {error}</p>}

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id}>
              <h3>{item.name}</h3>
              <p>Price: Rs. {item.price}</p>
<p>
  Quantity:
  <button
    onClick={() => handleUpdate(item.product_id, item.quantity - 1)}
  >
    -
  </button>

  <span style={{ margin: '0 12px' }}>
    {item.quantity}
  </span>

  <button
    onClick={() => handleUpdate(item.product_id, item.quantity + 1)}
  >
    +
  </button>
</p>              <p>Subtotal: Rs. {item.subtotal}</p>

              <button onClick={() => handleRemove(item.product_id)}>
                Remove
              </button>

              <hr />
            </div>
          ))}

          <h2>Total: Rs. {total}</h2>
          <button onClick={() => navigate('/checkout')}>
  Proceed to Checkout
</button>
        </>
      )}
    </div>
  );
}

export default Cart;