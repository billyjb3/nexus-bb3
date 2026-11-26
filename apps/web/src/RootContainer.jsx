import React from 'react';
import { Router, AuthenticatedRoutes, PageRoute } from '@billyjb3/global-react';
import { useAuthState, AuthContext, useActivityTimeout } from '@nexus-bb3/core';
import {
  LoginPage,
  NexusPage,
  LoadingPage,
  NavBar,
  FileManagerPage,
  VaultApp,
} from '@nexus-bb3/ui'
import AuthenticatedContainer from './AuthenticatedContainer.jsx';

const RootContainer = () => {
  const isDev = import.meta.env.DEV;
  const authState = useAuthState();
  const { isLoading, isAuthenticated, logout } = authState;
  useActivityTimeout(5*60*1000, logout, !isDev && isAuthenticated); // TODO: this should be moved into useAuthState

  return (
    <div className="height-page flex flex-column">
      <AuthContext.Provider value={authState}>
        <Router
          indexRedirect="/nexus"
          unauthenticatedRedirect="/login"
          isAuthenticated={isAuthenticated}
        >
          <PageRoute
            path="/login"
            Component={LoginPage}
          />
          <AuthenticatedRoutes
            isAuthenticated={isAuthenticated}
            isLoading={isLoading}
            unauthenticatedRedirect="/login"
          >
            <AuthenticatedContainer />
          </AuthenticatedRoutes>
        </Router>
      </AuthContext.Provider>
    </div>
  );
};

export default RootContainer;
