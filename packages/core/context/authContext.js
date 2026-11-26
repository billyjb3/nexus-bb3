import { createContext, useContext } from 'react';

export const AuthContext = createContext({
  isAuthLoading: true,
  createAccount: () => {},
  login: () => {},
  logout: () => {},
  userData: {},
});

export const useAuthContext = () => useContext(AuthContext);
