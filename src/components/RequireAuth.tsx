import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { ReactNode } from 'react';

export const RequireAuth = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated, isInitialized } = useAuth();
  const location = useLocation();

  if (!isInitialized) return <div>Cargando sistema...</div>; // [cite: 291]
  
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />; // [cite: 292]
  }

  return children;
};