import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // const handleLogin = async (e) => {
  //   e.preventDefault();

  //   try {
  //    await login({ username, password });

  //     setAuthTokens(response.data); // stores tokens in context
  //     localStorage.setItem('authTokens', JSON.stringify(response.data));
  //     navigate('/'); // redirect to homepage
  //   } catch (error) {
  //     // console.error('Login failed:', error);
  //     // alert('Login failed. Please check your credentials.');

  //     if (error.response) {
  //   console.error('Login failed:', error.response.data);
  //   alert(`Login failed: ${JSON.stringify(error.response.data)}`);
  // } else {
  //   console.error('Login failed (no response):', error);
  //   alert('Login failed: No response from server.');
  // }
      
  //   }
  // };

  const handleLogin = async (e) => {
  e.preventDefault();
  try {
    await login({ username, password });
    navigate('/'); // go to homepage if successful
  } catch (error) {
    alert('Login failed. Please check your credentials.');
  }
};

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      /><br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      /><br />
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
