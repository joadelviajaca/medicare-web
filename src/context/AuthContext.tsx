import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User } from '../types';
import { login as loginService, verifyToken } from '../services/auth.service';
import { jwtDecode } from 'jwt-decode';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isInitialized, setIsInitialized] = useState(false); // [cite: 264]

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('medicare_token');
      if (token) {
        const isValid = await verifyToken(token); // [cite: 267]
        if (isValid) {
          const decoded = jwtDecode<User>(token); // [cite: 268]
          setUser(decoded);
        } else {
          localStorage.removeItem('medicare_token'); // [cite: 269]
        }
      }
      setIsInitialized(true);
    };
    initAuth();
  }, []);

  const login = async (email: string, pass: string) => {
    const data = await loginService(email, pass); // [cite: 271]
    localStorage.setItem('medicare_token', data.token);
    const decoded = jwtDecode<User>(data.token);
    setUser(decoded);
  };

  const logout = () => {
    localStorage.removeItem('medicare_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      isInitialized, 
      login, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
};