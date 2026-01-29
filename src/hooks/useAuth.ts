/**
 * useAuth Hook
 * 
 * Custom hook for authentication state and actions.
 * 
 * TODO: Implement with actual auth service and store
 */

import { useState, useCallback } from 'react';
import authService, { AuthCredentials } from '../services/authService';

export interface UseAuthReturn {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: { id: string; email: string; name: string } | null;
  login: (credentials: AuthCredentials) => Promise<boolean>;
  logout: () => Promise<void>;
  register: (credentials: AuthCredentials & { name: string }) => Promise<boolean>;
}

/**
 * Hook for managing authentication state
 */
export const useAuth = (): UseAuthReturn => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<UseAuthReturn['user']>(null);

  const login = useCallback(async (credentials: AuthCredentials): Promise<boolean> => {
    setIsLoading(true);
    try {
      const response = await authService.login(credentials);
      if (response) {
        setIsAuthenticated(true);
        setUser(response.user);
        return true;
      }
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    try {
      await authService.logout();
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(
    async (credentials: AuthCredentials & { name: string }): Promise<boolean> => {
      setIsLoading(true);
      try {
        const response = await authService.register(credentials);
        if (response) {
          setIsAuthenticated(true);
          setUser(response.user);
          return true;
        }
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  return {
    isAuthenticated,
    isLoading,
    user,
    login,
    logout,
    register,
  };
};

export default useAuth;
