import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axios';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) {
      setAuth({ token, user: JSON.parse(user) });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/authenticate', { email, password });
      const { token } = response.data;
      
      localStorage.setItem('token', token);
      // Decode token or fetch user details here if needed
      // For now we assume email is the user identifier we have
      const userData = { email }; 
      localStorage.setItem('user', JSON.stringify(userData));
      
      setAuth({ token, user: userData });
      return true;
    } catch (error) {
      console.error("Login error", error);
      return false;
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await api.post('/auth/register', { name, email, password });
      const { token } = response.data;
      
      localStorage.setItem('token', token);
      const userData = { name, email };
      localStorage.setItem('user', JSON.stringify(userData));
      
      setAuth({ token, user: userData });
      return true;
    } catch (error) {
      console.error("Registration error", error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuth(null);
  };

  return (
    <AuthContext.Provider value={{ auth, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
