import { useEffect, useState } from 'react';
import { auth } from '../services';

export const useAuthState = (config = {}) => {
  const {
    authPersistence = auth.persistenceValues.browserSession,
  } = config;
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userData, setUserData] = useState({});
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const removeListener = auth.addAuthStateListener((user) => {
      const { userId, email } = user;
      if (userId) {
        setIsAuthenticated(true);
        setUserData({ userId, email });
      } else {
        setIsAuthenticated(false);
        setUserData({});
      }
      setIsLoading(false);
    });

    auth.setSessionPersistence(authPersistence); // TODO: what to do if this fails?

    return () => {
      removeListener();
    };
  }, []);

  const createAccount = (email, password) => {
    setIsLoading(true);
    auth.createAccount(email, password)
      .catch((error) => {
        setError(error)
        setIsLoading(false);
      });
  };

  const login = (email, password) => {
    setIsLoading(true);
    auth.login(email, password)
      .catch((error) => {
        setError(error)
        setIsLoading(false);
      });
  };

  const logout = () => {
    setIsLoading(true);
    auth.logout()
      .catch((error) => {
        setError(error)
        setIsLoading(false);
      });
  };

  return {
    isAuthenticated,
    isLoading,
    error,
    userData,
    createAccount,
    login,
    logout,
  };
};
