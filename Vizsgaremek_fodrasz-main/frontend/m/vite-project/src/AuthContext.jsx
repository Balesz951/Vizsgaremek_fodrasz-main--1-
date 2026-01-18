import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('fodrasz_token');
    if (stored) setToken(stored);
  }, []);

  const login = (newToken) => {
    setToken(newToken);
    localStorage.setItem('fodrasz_token', newToken);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('fodrasz_token');
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
