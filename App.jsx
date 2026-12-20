import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from './store/productSlice';
import ProductTable from './components/productstable';
import Auth from './components/auth';
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from './components/privateroute';
import { lazy, Suspense } from 'react';
import Dashboard from './components/dashboard';
import Cart from './components/cart';
import Orders from './components/orders';
import { addToCart } from './store/cartSlice';
import Checkout from './components/checkout';
import OrderConfirmation from './components/orderconfirmation';
import Navbar from './components/navbar';
const About = lazy(() => import('./components/about'));
import { increment, decrement, reset } from './store/counterSlice';

const productImages = {
  1: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",
  2: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  3: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600",
  4: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600",
  5: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
  6: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
  7: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600",
  8: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600",
  9: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600",
  10: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600",
  11: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
  12: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600"
};

function HomePage() {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );
const quantity = useSelector((state) => state.counter.quantity);
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div>
     <header>
  <p>Find your favourite products</p>
  <Auth />
</header>
      <main>
        <h2>Our Products</h2>

        <ProductTable products={products} />

        {loading && <p>Loading products...</p>}
        {error && <p>Error: {error}</p>}

        <div className="products">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <img
                src={productImages[product.id]}
                alt={product.name}
                className="product-image"
              />

              <h3>{product.name}</h3>
              <p>Category: {product.category}</p>
              <p>Price: Rs. {product.price}</p>

<div className="quantity-selector">
  <span>Quantity: </span>

  <button onClick={() => dispatch(decrement())}>−</button>

  <span>{quantity}</span>

  <button onClick={() => dispatch(increment())}>+</button>

  <button onClick={() => dispatch(reset())}>Reset</button>
</div>

<button
  onClick={() =>
    dispatch(addToCart({
      productId: product.id,
      quantity: quantity
    }))
  }
>
  Add to Cart
</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<HomePage />} />
        <Route
          path="/about"
          element={
            <Suspense fallback={<p>Loading About Page...</p>}>
              <About />
            </Suspense>
          }
        />
        <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route
            path="/order-confirmation"
            element={<OrderConfirmation />}
          />
        </Route>
      </Routes>
    </>
  );
}
export default App;