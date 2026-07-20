import { useState, useContext, createContext } from 'react';
import { usuarios } from '../utils/data';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (email, password) => {
    const usuario = usuarios.find(u => u.email === email && u.password === password && u.activo);
    if (usuario) {
      const { password, ...userWithoutPassword } = usuario;
      setUser(userWithoutPassword);
      setIsAuthenticated(true);
      return { success: true, user: userWithoutPassword };
    }
    return { success: false, message: "Credenciales incorrectas" };
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const hasRole = (roles) => {
    if (!user) return false;
    if (typeof roles === 'string') return user.rol === roles;
    return roles.includes(user.rol);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
