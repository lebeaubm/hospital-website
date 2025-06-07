import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);         // In-memory user state
  const [token, setToken] = useState(null);       // In-memory JWT token
  const [loading, setLoading] = useState(false);  // Optional: track loading state
  const [error, setError] = useState(null);       // Optional: track auth errors
  const [authTokens, setAuthTokens] = useState(null);

  // Login function
  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/login/', credentials);
      const { access, user } = response.data;

      setToken(access);
      setUser(user); // Make sure your backend returns user info like name, email, etc.
    } catch (err) {
      console.error('Login error:', err);
      setError('Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  // Register function
  const register = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      await axios.post('http://127.0.0.1:8000/api/register/', userData);
      // Optional: auto-login after registration
      await login({ username: userData.username, password: userData.password });
    } catch (err) {
      console.error('Registration error:', err);
      setError('Registration failed');
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, register, loading, error }}>
      {children}
    </AuthContext.Provider>
  );
};
