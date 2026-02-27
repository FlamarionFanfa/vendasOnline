import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = () => {
  const { auth, loading } = useAuth();

  if (loading) {
    return <div>Carregando...</div>;
  }

  return auth ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
