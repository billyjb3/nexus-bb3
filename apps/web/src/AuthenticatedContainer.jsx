import React, { useEffect, useState } from 'react';
import { PageRoute } from '@billyjb3/global-react';
import {
  useVaultState,
} from '@nexus-bb3/core';
import {
  NexusPage,
  NavBar,
  FileManagerPage,
  VaultApp,
} from '@nexus-bb3/ui'

const AuthenticatedContainer = () => {
  const vaultState = useVaultState();

  return (
    <>
      <NavBar />
      <PageRoute
        path="/nexus"
        Component={NexusPage}
      />
      <PageRoute
        path="/vault"
        Component={VaultApp}
        vaultState={vaultState}
      />
      <PageRoute
        path="/file-manager"
        Component={FileManagerPage}
      />
    </>
  )
};

export default AuthenticatedContainer;
