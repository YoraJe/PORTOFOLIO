import React, { createContext, useContext, useState } from 'react';

interface AuthContextType {
  isLoggedIn: boolean;
  username: string | null;
  login: (username: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState<string | null>(null);

  const ADMIN_USERNAME = 'admin';

  const login = (inputUsername: string): boolean => {
    const trimmedUsername = inputUsername.trim().toLowerCase();
    if (trimmedUsername === ADMIN_USERNAME) {
      setIsLoggedIn(true);
      setUsername('Administrator');
      localStorage.setItem('auth_username', 'admin');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUsername(null);
    localStorage.removeItem('auth_username');
  };

  // Check if user was previously logged in
  React.useEffect(() => {
    const savedUsername = localStorage.getItem('auth_username');
    if (savedUsername) {
      setIsLoggedIn(true);
      setUsername(savedUsername);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ isLoggedIn, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
