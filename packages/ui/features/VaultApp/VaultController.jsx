import React from 'react';

const VaultController = (props) => {
  const {
    vaultState,
    className = '',
  } = props;
  const {
    vaultMode,
    vaultList,
    selectedVault,
    onCreateVault,
  } = vaultState;

  if (vaultMode === 'create') {
    return (
      <div className={`${className}`}>
        <div className="pad-3-b text-align-center heading-5">New Vault</div>
        <div className="pad-3-b flex flex-justify-between">
          <label className="pad-3-r">Vault Name*:</label>
          <input
            id="vaultNameInput"
            type="text"
            className="color-bg-surface border-1 color-border-primary color-text-primary"
          />
        </div>
        <div className="pad-3-b flex flex-justify-between">
          <label className="pad-3-r">Vault Password*:</label>
          <input
            id="vaultPasswordInput"
            type="text"
            className="color-bg-surface border-1 color-border-primary color-text-primary"
          />
        </div>
        <div>
          <button
            onClick={onCreateVault}
            className="button-primary"
          >
            Create Vault
          </button>
        </div>
      </div>
    );
  }

  if (vaultMode === 'unlocked') {
    return (
      <div className={`${className}`}>
        <div className="pad-3-b text-align-center heading-5"></div>
      </div>
    );
  }

  return null;
};

export default VaultController;
