import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    // Mock login logic
    if (email.includes('patient')) {
      setUser({ email, role: 'patient' });
    } else if (email.includes('clinician')) {
      setUser({ email, role: 'clinician' });
    } else if (email.includes('admin')) {
      setUser({ email, role: 'admin' });
    } else {
      setUser({ email, role: 'patient' }); // default to patient
    }
  };

  const logout = () => {
    setUser(null);
  };

  const signup = (email, password, role) => {
    // Mock signup logic
    setUser({ email, role });
  };

  const value = { user, login, logout, signup };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
