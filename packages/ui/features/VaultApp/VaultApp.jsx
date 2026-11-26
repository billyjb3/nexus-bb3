import React from 'react';
import LoadingPage from '../LoadingPage/LoadingPage.jsx';
import ErrorPage from '../ErrorPage/ErrorPage.jsx';
import VaultController from './VaultController.jsx';
import VaultEntriesTable from './VaultEntriesTable.jsx';
import VaultEntry from './VaultEntry.jsx';
import './styles.scss';

const VaultApp = (props) => {
  const { vaultState } = props;
  const { isLoading, error } = vaultState;

  if (isLoading) return <LoadingPage />;
  if (error) return <ErrorPage error={error} />;

  return (
    <div className="flex-grow color-bg-primary color-text-primary body pad-3">
      <div className="content-container margin-auto-lr row">
        <VaultController
          vaultState={vaultState}
          className="col-4-md-up margin-2-r"
        />
        <VaultEntriesTable
          vaultState={vaultState}
          className="col-4-md-up margin-2-lr"
        />
        <VaultEntry
          vaultState={vaultState}
          className="col-4-md-up margin-2-l"
        />
      </div>
    </div>
  );
};

export default VaultApp;
