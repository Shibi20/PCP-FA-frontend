import { createContext, useContext, useReducer } from 'react';
import { AuthReducer, initialAuthState } from '../reducer/AuthReducer.js';
import * as authService from '../services/authService.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AuthReducer, initialAuthState);

  const loginUser = async (credentials) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const { token, user } = await authService.login(credentials);
      localStorage.setItem('authToken', token);
      localStorage.setItem('authUser', JSON.stringify(user));
      dispatch({ type: 'LOGIN_SUCCESS', payload: { token, user } });
      return token;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      localStorage.removeItem('authToken');
      dispatch({ type: 'LOGIN_FAILURE', payload: message });
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    dispatch({ type: 'LOGOUT' });
  };

  return <AuthContext.Provider value={{ ...state, loginUser, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
