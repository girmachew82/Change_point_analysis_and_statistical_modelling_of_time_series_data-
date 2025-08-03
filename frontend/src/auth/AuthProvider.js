import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();



export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    setAuth(!!token);
  }, []);

  const login = (username, password) => {
    if (username === 'admin' && password === '1234') {
      localStorage.setItem('authToken', 'fake-token');
      setAuth(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setAuth(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
// const logout = () => {
//   localStorage.removeItem('authToken');
//   setAuth(false);
//   window.location.href = '/login';
// };

export const useAuth = () => useContext(AuthContext);
