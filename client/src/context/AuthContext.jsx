// src/context/AuthContext.jsx — Global authentication state management

import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the context
const AuthContext = createContext(null);

// Custom hook to use auth anywhere in the app
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Provider component — wraps the whole app in App.jsx
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true); // true on first load

  // On mount, check localStorage for existing session
  useEffect(() => {
    const savedToken = localStorage.getItem('vv_token');
    const savedUser = localStorage.getItem('vv_user');

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }

    setLoading(false);
  }, []);

  // Called after successful login or register
  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('vv_token', authToken);
    localStorage.setItem('vv_user', JSON.stringify(userData));
  };

  // Called on logout
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('vv_token');
    localStorage.removeItem('vv_user');
  };

  const isLoggedIn = !!token;

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
};
