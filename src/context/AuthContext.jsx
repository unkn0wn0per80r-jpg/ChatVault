import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('chatvault_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const signup = async (email, password) => {
    const users = JSON.parse(localStorage.getItem('chatvault_users') || '{}');
    
    if (users[email]) {
      throw new Error('User already exists');
    }
    
    const newUser = { email, uid: Date.now().toString() };
    users[email] = { ...newUser, password };
    localStorage.setItem('chatvault_users', JSON.stringify(users));
    localStorage.setItem('chatvault_user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const login = async (email, password) => {
    const users = JSON.parse(localStorage.getItem('chatvault_users') || '{}');
    
    if (!users[email] || users[email].password !== password) {
      throw new Error('Invalid email or password');
    }
    
    const user = { email, uid: users[email].uid };
    localStorage.setItem('chatvault_user', JSON.stringify(user));
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem('chatvault_user');
    setUser(null);
  };

  const value = { user, signup, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
