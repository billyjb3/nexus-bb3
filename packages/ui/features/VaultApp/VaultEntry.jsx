import React, { useState } from 'react';
import { vaultEntryConfig } from '@nexus-bb3/core';

const VaultEntry = (props) => {
  const {
    vaultState,
    className = '',
  } = props;
  const {
    entryMode,
    vaultEntries,
    setEntryMode,
    selectedEntry,
    onNewEntry,
    onDeleteEntry,
    onEditEntry,
    onStartNewEntry,
  } = vaultState;

  return (
    <div className={`${className}`}>
      <div className="pad-3-b text-align-center heading-5">Vault Entry</div>
      {vaultEntryConfig.map(({ id, key, label }) => (
        <div className="pad-3-b row">
          <div className="col-4-md-up">
            <label className="">{label}</label>
          </div>
          <div className="col-8-md-up">
            {entryMode === 'view' && (
              <div className="">
                {vaultEntries[selectedEntry][key]}
              </div>
            )}
            {entryMode === 'new' && (
              <input
                id={id}
                type="text"
                className="color-bg-surface border-1 color-border-primary color-text-primary"
              />
            )}
            {entryMode === 'edit' && (
              <input
                id={id}
                type="text"
                className="color-bg-surface border-1 color-border-primary color-text-primary"
              />
            )}
          </div>
        </div>
        ))}
      <div>
        {entryMode === 'new' && (
          <button onClick={onNewEntry}>Add Entry</button>
        )}
        {entryMode === 'view' && (
          <div>
            <button
              onClick={onDeleteEntry}
              className="margin-3-r"
            >
              Delete Entry
            </button>
            <button
              onClick={() => setEntryMode('edit')}
              className="margin-3-r"
            >
              Edit Entry
            </button>
            <button onClick={onStartNewEntry}>New Entry</button>
          </div>
        )}
        {entryMode === 'edit' && (
          <div>
            <button
              className="margin-3-r"
              onClick={() => setEntryMode('view')}
            >
              Cancel
            </button>
            <button onClick={onEditEntry}>Save Changes</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VaultEntry;
