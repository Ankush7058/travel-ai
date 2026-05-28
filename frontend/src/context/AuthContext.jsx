import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('travel_ai_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);

  const saveSession = ({ token, user }) => {
    localStorage.setItem('travel_ai_token', token);
    localStorage.setItem('travel_ai_user', JSON.stringify(user));
    setUser(user);
  };

  const register = async (formData) => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', formData);
      saveSession(data);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const login = async (formData) => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', formData);
      saveSession(data);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('travel_ai_token');
    localStorage.removeItem('travel_ai_user');
    setUser(null);
  };

  useEffect(() => {
    const token = localStorage.getItem('travel_ai_token');
    if (!token) return;
    api.get('/auth/me').catch(logout);
  }, []);

  return <AuthContext.Provider value={{ user, loading, register, login, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
