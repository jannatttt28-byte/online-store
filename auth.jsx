import React, { useState } from 'react';
import axios from 'axios';

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = isLogin
        ? 'http://localhost:5000/auth/login'
        : 'http://localhost:5000/auth/register';

      const body = isLogin
        ? { email, password }
        : { name, email, password };

      const response = await axios.post(url, body);

      if (isLogin) {
        localStorage.setItem('token', response.data.token);
        setMessage('Login successful!');
      } else {
        setMessage('Registration successful! You can now login.');
        setIsLogin(true);
      }
    } catch (error) {
      setMessage(error.response?.data?.error || 'Something went wrong');
    }
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? 'Login' : 'Register'}</h2>

      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">
          {isLogin ? 'Login' : 'Register'}
        </button>
      </form>

      <p>{message}</p>

      <button onClick={() => {
        setIsLogin(!isLogin);
        setMessage('');
      }}>
        {isLogin ? 'Create an account' : 'Already have an account? Login'}
      </button>
    </div>
  );
}

export default Auth;