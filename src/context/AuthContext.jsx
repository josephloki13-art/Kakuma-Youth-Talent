// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import { api, auth } from '../services/api';
import { demoTalents } from '../services/demoData';

export const AuthContext = createContext();

const DEMO_ADMIN = {
  id: 'admin-1',
  name: 'Admin User',
  email: 'admin@kyth.org',
  role: 'admin',
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('currentUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      fetchUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchUser = async () => {
    try {
      // If current user is demo admin, skip API call
      if (user?.id === DEMO_ADMIN.id) {
        setUser(DEMO_ADMIN);
      } else {
        const response = await auth.getProfile();
        setUser(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch user:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    // === DEMO ADMIN LOGIN ===
    if (email === DEMO_ADMIN.email && password === 'admin123') {
      localStorage.setItem('currentUser', JSON.stringify(DEMO_ADMIN));
      setUser(DEMO_ADMIN);
      return DEMO_ADMIN;
    }

    // === DEMO TALENT LOGIN ===
    const persistedTalents = JSON.parse(localStorage.getItem('demoTalents')) || demoTalents;
    const demoUser = persistedTalents.find((t) => t.email === email);
    if (demoUser && password === 'demo123') {
      const userData = { ...demoUser, role: demoUser.role || 'talent' };
      localStorage.setItem('currentUser', JSON.stringify(userData));
      setUser(userData);
      return userData;
    }

    // === API LOGIN fallback ===
    const response = await auth.login({ email, password });
    const { token: newToken, user: userData } = response.data;

    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser(userData);
    api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;

    return userData;
  };

  const register = async (userData) => {
    const response = await api.auth.register(userData);
    const { token: newToken, user: newUser } = response.data;

    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser(newUser);
    api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;

    return newUser;
  };

  const logout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    delete api.defaults.headers.common['Authorization'];
  };

  const updateProfile = async (data) => {
    const response = await api.users.updateProfile(data);
    setUser(response.data);
    return response.data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};